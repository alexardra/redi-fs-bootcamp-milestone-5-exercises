// TODO: Import NextResponse from next/server
// import { NextResponse } from 'next/server';

/**
 * POST handler for /api/tweets
 * Creates a new tweet
 *
 * @param {Request} request - The incoming request object with body
 * @returns {Response} JSON response with the created tweet
 */
// TODO: Export an async function called POST
// export async function POST(request) {

  // TODO: Parse the request body
  // IMPORTANT: Don't forget to await!
  // const body = await request.json();

  // TODO: Extract the tweet data from the body
  // const { text, userId } = body;

  // TODO: Create a response object
  // const response = {
  //   message: 'Tweet created successfully',
  //   tweet: {
  //     text: text,
  //     userId: userId,
  //   },
  // };

  // TODO: Return a JSON response with 201 status code
  // 201 means "Created" - appropriate for POST requests that create new resources
  // return NextResponse.json(response, { status: 201 });

// }

// HINT: Always await request.json() - it's an async operation!
// HINT: Status 201 is the correct status for "Created"
// HINT: In a real app, you would save this to a database here
