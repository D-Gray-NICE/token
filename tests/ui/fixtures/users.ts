export const testLdapUser = {
  username: process.env.LDAP_USERNAME ?? "",
  password: process.env.LDAP_PASSWORD ?? "",
};

export const testLocalUser = {
  username: process.env.LOCAL_USERNAME ?? "",
  password: process.env.LOCAL_PASSWORD ?? "",
};
