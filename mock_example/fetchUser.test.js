/**
 * Completely mock the module './api.js'
 */
import {expect} from "@playwright/test";

jest.mock("./api.js", () => ({
    getUserFromApi: jest.fn(),   // create mock function
}));

import {getUserFromApi} from "./api.js";
import {fetchUser} from "./fetchUser.js";

describe("fetchUser by mock ", () => {
    it("should return fullName - typical values ", async () => {
        // Arrange — mock return value
        getUserFromApi.mockResolvedValue({
            first: "John",
            last: "Doe",
        });

        // Action
        const result = await fetchUser(123);

        // Assert
        expect(getUserFromApi).toHaveBeenCalledWith(123);
        expect(result).toEqual({
            first: "John",
            last: "Doe",
            fullName: "John Doe",
        });
    });

    it("should return full name special Char's  last name", async () => {
        getUserFromApi.mockResolvedValue(
            {
                first: "John",
                last: "Doe @$%^&*()!"
                ,
            });
        const result = await fetchUser(123);
        expect(getUserFromApi).toHaveBeenCalledWith(123);
        expect(result).toEqual({
            first: "John",
            last: "Doe @$%^&*()!",
            fullName: "John Doe @$%^&*()!",
        });
    });



        it("should handle API error gracefully", async () => {
            // Arrange — mock שגיאה
            getUserFromApi.mockRejectedValue(new Error("Network error"));

            // Act + Assert
            await expect(fetchUser(999)).rejects.toThrow("Network error");

            // בודקים שה־mock נקרא עם הפרמטר הנכון
            expect(getUserFromApi).toHaveBeenCalledWith(999);
        });



});
