# Lend a tool

1. Run `npm start`.
2. Send the tool and the member: `curl -X POST localhost:3217/loans -d '{"toolId":"drill","memberId":"sam"}'`.

The reply says when it is due. A tool that is already out is refused, and so is a third tool for a member who has two out.

To see what a member has out, run `curl localhost:3217/members/sam/loans`. Each loan shows its tool and due date.
