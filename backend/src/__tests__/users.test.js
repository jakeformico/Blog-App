import mongoose from "mongoose"
import { describe, expect, test, beforeEach } from '@jest/globals'
import {
  createUser,
  listAllUsers,
  getUserById,
//   updateUser,
  deleteUser,
} from '../services/users.js'
import { User } from '../db/models/user.js'

//https://jestjs.io/docs/next/api#describename-fn

// Test creating users

describe('creating users', () => {
    test('with all parameters should succeed', async () => {
        const user = {
            username: 'jacobf',
            password: 'password',
        }

        const createdUser = await createUser(user)
        expect(createUser._id).toBeInstanceOf(mongoose.Types.ObjectId)
        
        const foundUser = await User.findById(createdUser._id)
        expect(foundUser).toEqual(expect.objectContaining(user))

    })
  test('without username should fail', async () => {
    const user = {
            password: 'password',
        }
    try {
      await createUser(user)
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError)
      expect(err.message).toContain('`username` is required')
    }
  })
  test('without password should fail', async () => {
    const user = {
            username: 'jakeformicoooo',
        }
    try {
      await createUser(user)
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError)
      expect(err.message).toContain('`password` is required')
    }
  })

})

const sampleUsers = [
  { username: 'jakeformico', password: 'pw' },
  { username: 'jformico', password: 'pw' },
  { username: 'formico', password: 'pw' },
  { username: 'jakef', password: 'pw' },

]

let createdSampleUsers = []

beforeEach(async () => {
  await User.deleteMany({})
  createdSampleUsers = []
  for (const user of sampleUsers) {
    const createdUser = new User(user)
    createdSampleUsers.push(await createdUser.save())
  }
})


// Test listing users

describe('list users', () => {

    test('should return all users', async() => {
        const users = await listAllUsers()
        expect(users.length).toEqual(createdSampleUsers.length)
    })

})





// Testing getting a user
describe('getting a user', () => {
  test('should return the full user', async () => {
    const user = await getUserById(createdSampleUsers[0]._id)
    expect(user.toObject()).toEqual(createdSampleUsers[0].toObject())
  })

  test('should fail if the id does not exist', async () => {
    const user = await getUserById('000000000000000000000000')
    expect(user).toEqual(null)
  })
})

// Testing updating a user

// describe('updating users', () => {
//   test('should update the specified property', async () => {
//     await updateUser(createdSampleUsers[0]._id, {
//       author: 'Test Author',
//     })
//     const updatedUser = await User.findById(createdSampleUsers[0]._id)
//     expect(updatedUser.author).toEqual('Test Author')
//   })

//   test('should not update other properties', async () => {
//     await updateUser(createdSampleUsers[0]._id, {
//       author: 'Test Author',
//     })
//     const updatedUser = await User.findById(createdSampleUsers[0]._id)
//     expect(updatedUser.title).toEqual('Learning Redux')
//   })

//   test('should update the updatedAt timestamp', async () => {
//     await updateUser(createdSampleUsers[0]._id, {
//       author: 'Test Author',
//     })
//     const updatedUser = await User.findById(createdSampleUsers[0]._id)
//     expect(updatedUser.updatedAt.getTime()).toBeGreaterThan(
//       createdSampleUsers[0].updatedAt.getTime(),
//     )
//   })

//   test('should fail if the id does not exist', async () => {
//     const user = await updateUser('000000000000000000000000', {
//       author: 'Test Author',
//     })
//     expect(user).toEqual(null)
//   })
// })

// Testing deleting a user
describe('deleting users', () => {
  test('should remove the user from the database', async () => {
    const result = await deleteUser(createdSampleUsers[0]._id)
    expect(result.deletedCount).toEqual(1)
    const deletedUser = await User.findById(createdSampleUsers[0]._id)
    expect(deletedUser).toEqual(null)
  })

  test('should fail if the id does not exist', async () => {
    const result = await deleteUser('000000000000000000000000')
    expect(result.deletedCount).toEqual(0)
  })
})
