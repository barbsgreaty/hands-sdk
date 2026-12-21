import { defineErrors } from './errors.js'
import { fixtureErrors, type ErrorDetails } from './samples.js'

export const errors = defineErrors({
  LOCATION_REQUIRED: 422, OUTSIDE_PLACE: 422, ACCURACY_TOO_LOW: 422, OUTSIDE_WINDOW: 422,
  INCOMPLETE_PROOF: 409, EXPENSE_OVER_CAP: 422, TASK_NOT_OPEN: 409, HELD_LIMIT: 409,
  RECORD_TOO_LOW: 403, NOT_A_PARTY: 403, DEADLINE_PASSED: 409, NOT_SEATED: 403,
  ALREADY_VOTED: 409, NOT_ELIGIBLE: 403, MINT_NOT_ACCEPTED: 422, INSUFFICIENT_BALANCE: 422,
  RELAYER_LIMIT: 429, SIGNATURE_EXPIRED: 401, SIGNATURE_INVALID: 401, FILE_TOO_LARGE: 413,
  FILE_TYPE: 415, ACTION_UNAVAILABLE: 409, OWN_TASK: 403,
})
export type ErrorCode = keyof typeof errors.status
export const ApiError = errors.ApiError
export const errorDetails: ErrorDetails<ErrorCode> = {
  LOCATION_REQUIRED: ['Turn on location to capture this item.', true, 'upload'],
  OUTSIDE_PLACE: ['Move inside the task’s place and capture again.', true, 'upload'],
  ACCURACY_TOO_LOW: ['Wait for a more accurate location and try again.', true, 'upload'],
  OUTSIDE_WINDOW: ['Capture inside the task window and before the take ends.', true, 'upload'],
  INCOMPLETE_PROOF: ['Capture every item before submitting.', false, 'build'],
  EXPENSE_OVER_CAP: ['The expense is above the task’s cap.', false, 'upload'],
  TASK_NOT_OPEN: ['This task is no longer open.', false, 'build'],
  HELD_LIMIT: ['Submit or release a task before taking another.', false, 'build'],
  RECORD_TOO_LOW: ['You need more paid tasks to take this one.', false, 'build'],
  NOT_A_PARTY: ['This is private to the task’s parties and seated reviewers.', false, 'auth'],
  DEADLINE_PASSED: ['The deadline for that step has passed.', false, 'build'],
  NOT_SEATED: ['You have no seat on this review.', false, 'build'],
  ALREADY_VOTED: ['Your vote is already in.', false, 'build'],
  NOT_ELIGIBLE: ['You need more paid tasks to join the roll.', false, 'build'],
  MINT_NOT_ACCEPTED: ['Choose a mint accepted for escrow.', false, 'build'],
  INSUFFICIENT_BALANCE: ['Your balance does not cover the amount to lock.', false, 'build'],
  RELAYER_LIMIT: ['Fee coverage has reached its limit. Try again later.', true, 'co_sign'],
  SIGNATURE_EXPIRED: ['The signature expired. Sign again.', true, 'auth'],
  SIGNATURE_INVALID: ['The signature does not match this request.', false, 'auth'],
  FILE_TOO_LARGE: ['Choose a smaller file or record a shorter clip.', false, 'upload'],
  FILE_TYPE: ['This file type is not accepted for this item.', false, 'upload'],
  ACTION_UNAVAILABLE: ['This step is unavailable. Refresh the task.', false, 'build'],
  OWN_TASK: ['You cannot take a task you posted.', false, 'build'],
  VALIDATION_ERROR: ['Check the highlighted fields.', false, 'validation'],
  UNAUTHORIZED: ['Sign in to continue.', false, 'auth'],
  ORIGIN_NOT_ALLOWED: ['This origin is not allowed.', false, 'auth'],
  NOT_FOUND: ['Task not found.', false, 'read'],
  PROGRAM_UNAVAILABLE: ['The program is not ready yet.', true, 'build'],
  CONFIGURATION_REQUIRED: ['The market is waiting for configuration.', false, 'build'],
  IDEMPOTENCY_CONFLICT: ['That key belongs to a different submission.', false, 'send'],
  TRANSACTION_EXPIRED: ['The transaction expired. Build and sign again.', true, 'send'],
  PAYLOAD_TOO_LARGE: ['The request is too large.', false, 'validation'],
  UNSUPPORTED_MEDIA_TYPE: ['Send a JSON body.', false, 'validation'],
  SIMULATION_FAILED: ['Simulation failed. Nothing was sent.', true, 'simulation'],
  CHAIN_REFUSED: ['The program refused this transaction.', false, 'confirmation'],
  RATE_LIMITED: ['Too many requests. Wait a moment.', true, 'read'],
  INTERNAL_ERROR: ['The request could not be completed.', true, 'read'],
  UPSTREAM_UNAVAILABLE: ['The service is unavailable. Try again shortly.', true, 'read'],
}
export const failureFixtures = fixtureErrors(errorDetails, {
  VALIDATION_ERROR: { fieldErrors: { pay: ['Enter a positive amount.'] } },
  RELAYER_LIMIT: { retryAfterSeconds: 60 },
})
