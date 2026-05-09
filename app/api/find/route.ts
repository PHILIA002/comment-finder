import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { url, nickname } = await req.json();

    const pattern = /station\/([^\/]+)\/post\/([^\/#?]+)/;

    const match = url.match(pattern);

    if (!match) {
      return NextResponse.json(
        {
          error: "잘못된 URL",
        },
        {
          status: 400,
        }
      );
    }

    const streamer = match[1];
    const titleNo = match[2];

    const api =
      `https://chapi.sooplive.com/api/` +
      `${streamer}/title/${titleNo}/comment` +
      `?page=1&orderby=reg_date` +
      `&p_comment_no=&c_comment_no=` +
      `&p_highlight_no=&c_highlight_no=`;

    // 첫 페이지 요청
    const firstRes = await fetch(api, {
      headers: {
        Referer: url,
      },
    });

    const firstJson = await firstRes.json();

    const lastPage =
      firstJson?.meta?.last_page || 1;

    let results: any[] = [];

    // 전체 페이지 순회
    for (let page = 1; page <= lastPage; page++) {
      const pageApi =
        `https://chapi.sooplive.com/api/` +
        `${streamer}/title/${titleNo}/comment` +
        `?page=${page}&orderby=reg_date` +
        `&p_comment_no=&c_comment_no=` +
        `&p_highlight_no=&c_highlight_no=`;

      const res = await fetch(pageApi, {
        headers: {
          Referer: url,
        },
      });

      const json = await res.json();

      const data = json?.data || [];

      const filtered = data.filter(
        (r: any) =>
          r.user_id === nickname ||
          r.user_nick?.includes(nickname)
      );

      const mapped = filtered.map((r: any) => ({
        author: r.user_nick,
        content: r.comment,
        link: `${url}#comment_noti${r.p_comment_no}`,
      }));

      results.push(...mapped);
    }

    return NextResponse.json({
      comments: results,
    });
  } catch (e) {
    console.error(e);

    return NextResponse.json(
      {
        error: String(e),
      },
      {
        status: 500,
      }
    );
  }
}