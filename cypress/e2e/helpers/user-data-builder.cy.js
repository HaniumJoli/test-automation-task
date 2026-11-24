import { buildUserData } from "../../support/helpers/userDataBuilder";

describe("User data builder", () => {
  it("generates a username within the allowed length", () => {
    const { username } = buildUserData();

    expect(username).to.have.length.within(5, 40);
  });

  it("generates a different username on every call", () => {
    expect(buildUserData().username).not.to.equal(buildUserData().username);
  });

  it("generates a password that meets the policy", () => {
    const { password } = buildUserData();

    expect(password).to.have.length.of.at.least(7);
    expect(password).to.match(/[a-z]/);
    expect(password).to.match(/[A-Z]/);
    expect(password).to.match(/\d/);
  });

  it("lets a caller override a field", () => {
    expect(buildUserData({ status: "Disabled" }).status).to.equal("Disabled");
  });
});