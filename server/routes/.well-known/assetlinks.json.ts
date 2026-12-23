import { PLAY_PACKAGE } from '../../../shared/stores'

// Lets Android open shared offer links in the app (App Links, task E6).
// Public SHA-256 fingerprints of the Play app signing certificates (Play Console →
// App signing → all fingerprints). All are listed because a device can hold a build
// signed with the current key or an earlier one. Not the upload key.
export default defineEventHandler(() => [
  {
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: PLAY_PACKAGE,
      sha256_cert_fingerprints: [
        '78:50:9D:4A:BD:64:06:EA:79:DC:13:25:95:42:EC:F8:11:79:67:DB:5C:D8:26:0B:35:95:BD:83:56:C1:1E:87',
        '58:05:5F:37:7A:DA:E3:38:93:A2:52:56:48:A6:92:6D:4E:4C:C9:9E:DB:40:CB:B6:EC:18:13:5C:75:6B:D4:40',
        '05:40:9E:03:CA:83:AB:84:12:5A:64:03:6D:5F:4E:2D:A6:E1:D8:26:DA:C1:A2:77:98:49:D1:1F:85:08:8F:8C',
      ],
    },
  },
])
