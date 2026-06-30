import { test } from '@playwright/test';

test('ลอง attach ไฟล์', async () => {
  // แนบไฟล์ dummy.txt เข้าไปใน report
  await test.info().attach('dummy.txt', {
    contentType: 'text/plain',
    body: Buffer.from('ok'),
  });
});
