import { useReducer, useState, useMemo } from 'react'

// ——— Helpers ———
const createId = () => Math.random().toString(36).slice(2, 11)

const MOCK_USERS = [
  { id: 'alice', name: 'Alice', avatar: 'A', color: 'bg-rose-500' },
  { id: 'bob', name: 'Bob', avatar: 'B', color: 'bg-emerald-500' },
  { id: 'charlie', name: 'Charlie', avatar: 'C', color: 'bg-violet-500' },
]

const CUISINE_COLORS = {
  Italian: 'bg-amber-500/20 text-amber-200 border-amber-500/40',
  Mexican: 'bg-green-500/20 text-green-200 border-green-500/40',
  Japanese: 'bg-red-500/20 text-red-200 border-red-500/40',
  Indian: 'bg-orange-500/20 text-orange-200 border-orange-500/40',
  French: 'bg-blue-500/20 text-blue-200 border-blue-500/40',
  American: 'bg-sky-500/20 text-sky-200 border-sky-500/40',
  Thai: 'bg-pink-500/20 text-pink-200 border-pink-500/40',
  Mediterranean: 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40',
  Other: 'bg-slate-500/20 text-slate-200 border-slate-500/40',
}

const STATUS_OPTIONS = [
  { id: 'favorite', label: '⭐ Favorite', icon: '⭐' },
  { id: 'toTry', label: '👀 To Try', icon: '👀' },
  { id: 'madeBefore', label: '✅ Made Before', icon: '✅' },
]

const getCuisineClass = (cuisine) =>
  CUISINE_COLORS[cuisine] || CUISINE_COLORS.Other

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const MEAL_SLOTS = ['Breakfast', 'Lunch', 'Dinner']
const getSlotKey = (day, slot) => `${day.slice(0, 3).toLowerCase()}-${slot.toLowerCase()}`

// ——— Seed data ———
const createSeedRecipes = () => {
  const alice = MOCK_USERS[0].id
  const bob = MOCK_USERS[1].id
  const getName = (id) => MOCK_USERS.find((u) => u.id === id)?.name || 'Unknown'
  return [
    {
      id: createId(),
      userId: alice,
      authorName: getName(alice),
      shared: true,
      name: 'Spaghetti Carbonara',
      description: 'Classic Roman pasta with eggs, cheese, guanciale, and black pepper.',
      ingredients: ['Spaghetti', 'Guanciale', 'Eggs', 'Pecorino Romano', 'Black pepper'],
      instructions: ['Cook pasta al dente.', 'Fry guanciale until crispy.', 'Mix eggs and cheese.', 'Toss hot pasta with guanciale, remove from heat, add egg mix and toss quickly.', 'Season with pepper.'],
      cuisineType: 'Italian',
      prepTime: 15,
      cookTime: 20,
      servings: 4,
      imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
      status: 'favorite',
    },
    {
      id: createId(),
      userId: alice,
      authorName: getName(alice),
      shared: false,
      name: 'Tacos al Pastor',
      description: 'Marinated pork tacos with pineapple and cilantro.',
      ingredients: ['Pork shoulder', 'Pineapple', 'Achiote', 'Cilantro', 'Corn tortillas', 'Lime'],
      instructions: ['Marinate pork in achiote paste overnight.', 'Grill or roast with pineapple.', 'Slice and serve on tortillas with cilantro and lime.'],
      cuisineType: 'Mexican',
      prepTime: 30,
      cookTime: 45,
      servings: 6,
      imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400',
      status: 'toTry',
    },
    {
      id: createId(),
      userId: bob,
      authorName: getName(bob),
      shared: true,
      name: 'Chicken Tikka Masala',
      description: 'Creamy tomato-based curry with tender spiced chicken.',
      ingredients: ['Chicken breast', 'Yogurt', 'Tomato puree', 'Cream', 'Garam masala', 'Ginger', 'Garlic'],
      instructions: ['Marinate chicken in yogurt and spices for 1 hour.', 'Grill or broil chicken until charred.', 'Simmer tomato puree with cream and spices.', 'Add chicken and simmer 10 minutes.'],
      cuisineType: 'Indian',
      prepTime: 25,
      cookTime: 35,
      servings: 4,
      imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
      status: 'madeBefore',
    },
    {
      id: createId(),
      userId: bob,
      authorName: getName(bob),
      shared: true,
      name: 'Ramen',
      description: 'Rich broth with noodles, chashu, and soft egg.',
      ingredients: ['Pork bones', 'Noodles', 'Chashu pork', 'Soft-boiled eggs', 'Green onions', 'Nori'],
      instructions: ['Simmer pork bones for broth 6–12 hours.', 'Cook noodles separately.', 'Slice chashu and halve eggs.', 'Assemble bowls with broth, noodles, and toppings.'],
      cuisineType: 'Japanese',
      prepTime: 45,
      cookTime: 360,
      servings: 4,
      imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a2854112c0b?w=400',
      status: 'toTry',
    },
    {
      id: createId(),
      userId: MOCK_USERS[2].id,
      authorName: MOCK_USERS[2].name,
      shared: false,
      name: 'Croissant',
      description: 'Buttery, flaky French pastry.',
      ingredients: ['Flour', 'Butter', 'Yeast', 'Milk', 'Sugar', 'Salt'],
      instructions: ['Make dough and laminate with butter in layers.', 'Fold and chill repeatedly.', 'Shape, proof, and bake until golden.'],
      cuisineType: 'French',
      prepTime: 60,
      cookTime: 25,
      servings: 12,
      imageUrl: '',
      status: 'madeBefore',
    },
  ]
}

// ——— Reducer ———
const recipeReducer = (state, action) => {
  const getName = (id) => MOCK_USERS.find((u) => u.id === id)?.name || 'Unknown'
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          ...action.payload,
          id: action.payload.id || createId(),
          authorName: getName(action.payload.userId),
        },
      ]
    case 'EDIT':
      return state.map((r) =>
        r.id === action.payload.id
          ? { ...r, ...action.payload, authorName: r.authorName }
          : r
      )
    case 'DELETE':
      return state.filter((r) => r.id !== action.payload.id)
    case 'TOGGLE_STATUS':
      return state.map((r) =>
        r.id === action.payload.id
          ? { ...r, status: action.payload.status }
          : r
      )
    case 'TOGGLE_SHARED':
      return state.map((r) =>
        r.id === action.payload.id ? { ...r, shared: !r.shared } : r
      )
    default:
      return state
  }
}

// ——— Reviews reducer ———
const reviewsReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_REVIEW':
      return [...state, { ...action.payload, id: action.payload.id || createId() }]
    default:
      return state
  }
}

// ——— Toast ———
function Toast({ message, type = 'success', onDismiss }) {
  const bg = type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 rounded-xl px-4 py-3 shadow-lg ${bg} text-white transition-all duration-300`}
      role="alert"
    >
      {message}
      <button
        type="button"
        onClick={onDismiss}
        className="ml-3 text-white/80 hover:text-white"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  )
}

// ——— Star rating display / input ———
function StarRating({ value, onChange, readonly = false, dark }) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <div className="flex gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => !readonly && onChange?.(star)}
          className={`text-lg leading-none ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'} transition-transform ${value >= star ? 'text-amber-400' : dark ? 'text-slate-600' : 'text-slate-300'}`}
          aria-label={readonly ? `${value} stars` : `Rate ${star} stars`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function AddReviewForm({ recipeId, currentUserName, onSubmit, dark }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const input = dark ? 'bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400' : 'bg-slate-50 border-slate-200 text-slate-800'
  return (
    <div className={`rounded-xl border p-4 ${dark ? 'border-slate-600 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}>
      <h4 className="font-medium mb-2">Add your review</h4>
      <div className="mb-2">
        <span className="text-sm text-slate-400 mr-2">Rating:</span>
        <StarRating value={rating} onChange={setRating} dark={dark} />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Optional comment..."
        rows={2}
        className={`w-full rounded-lg border px-3 py-2 text-sm ${input}`}
      />
      <button
        type="button"
        onClick={() => {
          if (rating < 1) return
          onSubmit({ recipeId, rating, comment: comment.trim(), reviewerName: currentUserName })
          setRating(0)
          setComment('')
        }}
        className="mt-2 rounded-lg px-3 py-1.5 text-sm bg-amber-600 text-white hover:bg-amber-500 disabled:opacity-50"
        disabled={rating < 1}
      >
        Submit review
      </button>
    </div>
  )
}

// ——— Recipe Modal (Add / Edit / View) ———
function RecipeModal({
  mode,
  recipe,
  currentUserId,
  currentUserName,
  reviews = [],
  onClose,
  onSave,
  onEdit,
  onDelete,
  onAddReview,
  dark,
}) {
  const isView = mode === 'view'
  const isEdit = mode === 'edit'
  const isAdd = mode === 'add'

  const [form, setForm] = useState(
    recipe
      ? {
          name: recipe.name,
          description: recipe.description,
          ingredients: recipe.ingredients.join('\n'),
          instructions: recipe.instructions.join('\n'),
          cuisineType: recipe.cuisineType,
          prepTime: String(recipe.prepTime),
          cookTime: String(recipe.cookTime),
          servings: String(recipe.servings),
          imageUrl: recipe.imageUrl || '',
        }
      : {
          name: '',
          description: '',
          ingredients: '',
          instructions: '',
          cuisineType: 'Italian',
          prepTime: '',
          cookTime: '',
          servings: '',
          imageUrl: '',
        }
  )

  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.description.trim()) e.description = 'Description is required'
    const ing = form.ingredients.trim().split('\n').filter(Boolean)
    if (ing.length === 0) e.ingredients = 'At least one ingredient is required'
    const inst = form.instructions.trim().split('\n').filter(Boolean)
    if (inst.length === 0) e.instructions = 'At least one step is required'
    if (!form.cuisineType.trim()) e.cuisineType = 'Cuisine is required'
    const prep = parseInt(form.prepTime, 10)
    if (form.prepTime !== '' && (isNaN(prep) || prep < 0)) e.prepTime = 'Must be a non-negative number'
    const cook = parseInt(form.cookTime, 10)
    if (form.cookTime !== '' && (isNaN(cook) || cook < 0)) e.cookTime = 'Must be a non-negative number'
    const serv = parseInt(form.servings, 10)
    if (form.servings !== '' && (isNaN(serv) || serv < 1)) e.servings = 'Must be at least 1'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const ingredients = form.ingredients.trim().split('\n').filter(Boolean)
    const instructions = form.instructions.trim().split('\n').filter(Boolean)
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      ingredients,
      instructions,
      cuisineType: form.cuisineType.trim(),
      prepTime: form.prepTime ? parseInt(form.prepTime, 10) : 0,
      cookTime: form.cookTime ? parseInt(form.cookTime, 10) : 0,
      servings: form.servings ? parseInt(form.servings, 10) : 1,
      imageUrl: form.imageUrl.trim() || '',
    }
    if (isAdd) {
      payload.userId = currentUserId
      payload.shared = false
      payload.status = 'toTry'
      onSave({ type: 'ADD', payload })
    } else {
      onSave({ type: 'EDIT', payload: { ...payload, id: recipe.id, userId: recipe.userId, shared: recipe.shared, status: recipe.status } })
    }
    onClose()
  }

  const base = dark ? 'bg-slate-800 text-slate-100 border-slate-600' : 'bg-white text-slate-800 border-slate-200'
  const input = dark ? 'bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400' : 'bg-slate-50 border-slate-200 text-slate-800'

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-xl ${base}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-inherit px-6 py-4 backdrop-blur-sm">
          <h2 className="text-xl font-semibold">
            {isAdd ? 'Add Recipe' : isView ? 'Recipe Details' : 'Edit Recipe'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {isView ? (
          <div className="p-6 space-y-4">
            {recipe.imageUrl && (
              <img
                src={recipe.imageUrl}
                alt={recipe.name}
                className="w-full h-48 object-cover rounded-xl"
              />
            )}
            <p className="text-slate-400 text-sm">by {recipe.authorName}</p>
            {(() => {
              const recipeReviews = reviews.filter((r) => r.recipeId === recipe.id)
              const avg = recipeReviews.length ? (recipeReviews.reduce((a, r) => a + r.rating, 0) / recipeReviews.length).toFixed(1) : null
              return (
                <div className="flex items-center gap-2 text-sm">
                  {avg != null ? (
                    <>
                      <StarRating value={Number(avg)} readonly dark={dark} />
                      <span className="text-slate-400">
                        {avg} ⭐ ({recipeReviews.length} {recipeReviews.length === 1 ? 'review' : 'reviews'})
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-500">No reviews yet</span>
                  )}
                </div>
              )
            })()}
            <p>{recipe.description}</p>
            <div className="flex flex-wrap gap-2">
              <span className={`px-2 py-1 rounded-lg border text-sm ${getCuisineClass(recipe.cuisineType)}`}>
                {recipe.cuisineType}
              </span>
              <span className="text-sm text-slate-400">
                Prep: {recipe.prepTime} min · Cook: {recipe.cookTime} min · Serves {recipe.servings}
              </span>
            </div>
            <div>
              <h3 className="font-medium mb-1">Ingredients</h3>
              <ul className="list-disc list-inside text-slate-300">
                {recipe.ingredients.map((i, idx) => (
                  <li key={idx}>{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-1">Instructions</h3>
              <ol className="list-decimal list-inside space-y-1 text-slate-300">
                {recipe.instructions.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-medium mb-2">Reviews</h3>
              {reviews.filter((r) => r.recipeId === recipe.id).length === 0 ? (
                <p className="text-slate-500 text-sm">No reviews yet.</p>
              ) : (
                <ul className="space-y-3">
                  {reviews.filter((r) => r.recipeId === recipe.id).map((rev) => (
                    <li key={rev.id} className={`rounded-lg border p-3 text-sm ${dark ? 'border-slate-600 bg-slate-700/50' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{rev.reviewerName}</span>
                        <StarRating value={rev.rating} readonly dark={dark} />
                      </div>
                      {rev.comment && <p className="mt-1 text-slate-400">{rev.comment}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {recipe.userId !== currentUserId && onAddReview && (
              <AddReviewForm recipeId={recipe.id} currentUserName={currentUserName} onSubmit={onAddReview} dark={dark} />
            )}
            {recipe.userId === currentUserId && (
              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => onEdit(recipe)}
                  className="rounded-lg px-4 py-2 bg-sky-600 text-white hover:bg-sky-500"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => { onDelete(recipe.id); onClose(); }}
                  className="rounded-lg px-4 py-2 bg-red-600/80 text-white hover:bg-red-500"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={`w-full rounded-lg border px-3 py-2 ${input}`}
                placeholder="Recipe name"
              />
              {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={2}
                className={`w-full rounded-lg border px-3 py-2 ${input}`}
                placeholder="Short description"
              />
              {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Ingredients * (one per line)</label>
              <textarea
                value={form.ingredients}
                onChange={(e) => setForm((f) => ({ ...f, ingredients: e.target.value }))}
                rows={4}
                className={`w-full rounded-lg border px-3 py-2 ${input}`}
                placeholder="Flour&#10;Sugar&#10;..."
              />
              {errors.ingredients && <p className="text-red-400 text-sm mt-1">{errors.ingredients}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Instructions * (one step per line)</label>
              <textarea
                value={form.instructions}
                onChange={(e) => setForm((f) => ({ ...f, instructions: e.target.value }))}
                rows={4}
                className={`w-full rounded-lg border px-3 py-2 ${input}`}
                placeholder="Step 1&#10;Step 2&#10;..."
              />
              {errors.instructions && <p className="text-red-400 text-sm mt-1">{errors.instructions}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Cuisine *</label>
                <select
                  value={form.cuisineType}
                  onChange={(e) => setForm((f) => ({ ...f, cuisineType: e.target.value }))}
                  className={`w-full rounded-lg border px-3 py-2 ${input}`}
                >
                  {Object.keys(CUISINE_COLORS).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Servings</label>
                <input
                  type="number"
                  min="1"
                  value={form.servings}
                  onChange={(e) => setForm((f) => ({ ...f, servings: e.target.value }))}
                  className={`w-full rounded-lg border px-3 py-2 ${input}`}
                />
                {errors.servings && <p className="text-red-400 text-sm mt-1">{errors.servings}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Prep time (min)</label>
                <input
                  type="number"
                  min="0"
                  value={form.prepTime}
                  onChange={(e) => setForm((f) => ({ ...f, prepTime: e.target.value }))}
                  className={`w-full rounded-lg border px-3 py-2 ${input}`}
                />
                {errors.prepTime && <p className="text-red-400 text-sm mt-1">{errors.prepTime}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cook time (min)</label>
                <input
                  type="number"
                  min="0"
                  value={form.cookTime}
                  onChange={(e) => setForm((f) => ({ ...f, cookTime: e.target.value }))}
                  className={`w-full rounded-lg border px-3 py-2 ${input}`}
                />
                {errors.cookTime && <p className="text-red-400 text-sm mt-1">{errors.cookTime}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image URL (optional)</label>
              <input
                type="url"
                value={form.imageUrl}
                onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                className={`w-full rounded-lg border px-3 py-2 ${input}`}
                placeholder="https://..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 border border-inherit hover:bg-white/10">
                Cancel
              </button>
              <button type="submit" className="rounded-lg px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-500">
                {isAdd ? 'Add Recipe' : 'Save'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

// ——— Recipe Card ———
function RecipeCard({ recipe, currentUserId, dark, ratingInfo, selected, onToggleSelect, onView, onEdit, onDelete, onToggleStatus, onToggleShared }) {
  const isOwner = recipe.userId === currentUserId
  const statusInfo = STATUS_OPTIONS.find((s) => s.id === recipe.status)
  const showCheckbox = onToggleSelect != null

  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-xl hover:scale-[1.02] ${dark ? 'bg-slate-800 border-slate-600 hover:border-slate-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}
    >
      <div
        className="relative h-40 bg-slate-700 cursor-pointer"
        onClick={() => onView(recipe)}
      >
        {showCheckbox && (
          <div
            className="absolute top-2 right-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <label className={`flex items-center justify-center w-8 h-8 rounded-lg border-2 cursor-pointer transition-colors ${selected ? 'bg-sky-600 border-sky-500' : dark ? 'bg-slate-700/90 border-slate-500' : 'bg-white/90 border-slate-300'}`}>
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onToggleSelect(recipe.id)}
                className="sr-only"
              />
              {selected ? <span className="text-white text-sm">✓</span> : null}
            </label>
          </div>
        )}
        {recipe.imageUrl ? (
          <img src={recipe.imageUrl} alt={recipe.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500 text-4xl">
            🍳
          </div>
        )}
        <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
          <span className={`px-2 py-1 rounded-lg border text-xs font-medium ${getCuisineClass(recipe.cuisineType)}`}>
            {recipe.cuisineType}
          </span>
          {isOwner && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onToggleShared(recipe.id); }}
              className={`rounded-lg px-2 py-1 text-xs ${recipe.shared ? 'bg-amber-500/30 text-amber-200' : 'bg-slate-600/80 text-slate-300'}`}
              title={recipe.shared ? 'Shared' : 'Share'}
            >
              {recipe.shared ? '✓ Shared' : 'Share'}
            </button>
          )}
        </div>
        <div className="absolute bottom-2 left-2">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onToggleStatus(recipe.id); }}
            className={`rounded-lg px-2 py-1 text-xs font-medium ${dark ? 'bg-slate-700/90 text-slate-200' : 'bg-white/90 text-slate-700'}`}
            title="Change status"
          >
            {statusInfo?.icon} {statusInfo?.label}
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate" onClick={() => onView(recipe)}>
          {recipe.name}
        </h3>
        {!isOwner && <p className="text-xs text-slate-400 mt-0.5">by {recipe.authorName}</p>}
        {ratingInfo && ratingInfo.count > 0 && (
          <p className="text-xs text-amber-400/90 mt-0.5">
            {ratingInfo.average} ⭐ ({ratingInfo.count} {ratingInfo.count === 1 ? 'review' : 'reviews'})
          </p>
        )}
        <p className="text-sm text-slate-400 mt-1 line-clamp-2">{recipe.description}</p>
        <p className="text-xs text-slate-500 mt-2">
          {recipe.prepTime + recipe.cookTime} min · {recipe.servings} servings
        </p>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={() => onView(recipe)}
            className="flex-1 rounded-lg py-2 text-sm font-medium bg-sky-600 text-white hover:bg-sky-500"
          >
            View
          </button>
          {isOwner && (
            <>
              <button type="button" onClick={() => onEdit(recipe)} className="rounded-lg py-2 px-3 text-sm border border-inherit hover:bg-white/10">
                Edit
              </button>
              <button type="button" onClick={() => onDelete(recipe.id)} className="rounded-lg py-2 px-3 text-sm text-red-400 hover:bg-red-500/20">
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ——— Empty state ———
function EmptyState({ message, dark }) {
  return (
    <div className={`rounded-2xl border-2 border-dashed py-16 px-8 text-center ${dark ? 'border-slate-600 text-slate-400' : 'border-slate-300 text-slate-500'}`}>
      <p className="text-4xl mb-4">📖</p>
      <p>{message}</p>
    </div>
  )
}

// ——— Shopping List Modal ———
function ShoppingListModal({ recipeIds, recipes, onClose, onCopy, dark }) {
  const ingredients = useMemo(() => {
    const list = recipeIds.flatMap((id) => {
      const r = recipes.find((rec) => rec.id === id)
      return (r?.ingredients || []).map((i) => i.trim()).filter(Boolean)
    })
    return [...new Set(list)]
  }, [recipeIds, recipes])

  const [checked, setChecked] = useState({})
  const toggle = (ing) => setChecked((c) => ({ ...c, [ing]: !c[ing] }))
  const clearList = () => setChecked({})

  const base = dark ? 'bg-slate-800 text-slate-100 border-slate-600' : 'bg-white text-slate-800 border-slate-200'
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className={`w-full max-w-lg max-h-[85vh] overflow-hidden flex flex-col rounded-2xl border shadow-xl ${base}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-inherit px-6 py-4 shrink-0">
          <h2 className="text-xl font-semibold">Shopping List</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close">×</button>
        </div>
        <div className="flex gap-2 px-6 py-3 border-b border-inherit shrink-0">
          <button type="button" onClick={clearList} className="rounded-lg px-3 py-1.5 text-sm border border-inherit hover:bg-white/10">Clear list</button>
          <button type="button" onClick={() => onCopy(ingredients)} className="rounded-lg px-3 py-1.5 text-sm bg-sky-600 text-white hover:bg-sky-500">Copy to clipboard</button>
        </div>
        <ul className="overflow-y-auto p-6 space-y-2">
          {ingredients.length === 0 ? (
            <li className="text-slate-500 text-sm">No ingredients.</li>
          ) : (
            ingredients.map((ing) => (
              <li key={ing} className="flex items-center gap-3">
                <label className={`flex items-center justify-center w-6 h-6 rounded border-2 cursor-pointer shrink-0 ${checked[ing] ? 'bg-emerald-600 border-emerald-500' : 'border-inherit'}`}>
                  <input type="checkbox" checked={!!checked[ing]} onChange={() => toggle(ing)} className="sr-only" />
                  {checked[ing] ? <span className="text-white text-xs">✓</span> : null}
                </label>
                <span className={checked[ing] ? 'line-through text-slate-500' : ''}>{ing}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

// ——— Recipe Picker Modal (for meal planner) ———
function RecipePickerModal({ recipes, onSelect, onClose, dark }) {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const lower = q.trim().toLowerCase()
    if (!lower) return recipes
    return recipes.filter((r) => r.name.toLowerCase().includes(lower) || r.cuisineType.toLowerCase().includes(lower))
  }, [recipes, q])
  const base = dark ? 'bg-slate-800 text-slate-100 border-slate-600' : 'bg-white text-slate-800 border-slate-200'
  const input = dark ? 'bg-slate-700 border-slate-600 placeholder-slate-400' : 'bg-slate-50 border-slate-200'
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className={`w-full max-w-md max-h-[70vh] overflow-hidden flex flex-col rounded-2xl border shadow-xl ${base}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-inherit px-4 py-3 shrink-0">
          <h2 className="text-lg font-semibold">Choose recipe</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close">×</button>
        </div>
        <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search recipes..." className={`mx-4 mt-3 rounded-lg border px-3 py-2 text-sm ${input}`} />
        <ul className="overflow-y-auto p-4 space-y-1">
          {filtered.length === 0 ? <li className="text-slate-500 text-sm">No recipes match.</li> : filtered.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => { onSelect(r.id); onClose(); }} className={`w-full text-left rounded-lg px-3 py-2 flex items-center justify-between gap-2 hover:bg-white/10 transition-colors`}>
                <span className="font-medium truncate">{r.name}</span>
                <span className={`shrink-0 px-2 py-0.5 rounded border text-xs ${getCuisineClass(r.cuisineType)}`}>{r.cuisineType}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ——— App ———
export default function App() {
  const [recipes, dispatch] = useReducer(recipeReducer, createSeedRecipes())
  const [reviews, dispatchReview] = useReducer(reviewsReducer, [])
  const [currentUserId, setCurrentUserId] = useState(MOCK_USERS[0].id)
  const [dark, setDark] = useState(true)
  const [activeTab, setActiveTab] = useState('my') // my | shared | community | planner
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [maxPrepTime, setMaxPrepTime] = useState(120)
  const [selectedRecipeIds, setSelectedRecipeIds] = useState([])
  const [shoppingListOpen, setShoppingListOpen] = useState(false)
  const [planner, setPlanner] = useState({}) // { [userId]: { [slotKey]: recipeId } }
  const [plannerPickerSlot, setPlannerPickerSlot] = useState(null) // slotKey when open

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  const handleAdd = () => setModal({ mode: 'add' })
  const handleEdit = (recipe) => setModal({ mode: 'edit', recipe })
  const handleView = (recipe) => setModal({ mode: 'view', recipe })
  const handleCloseModal = () => setModal(null)

  const handleSave = (action) => {
    dispatch(action)
    if (action.type === 'ADD') showToast('Recipe added!')
    if (action.type === 'EDIT' && action.payload.id && !action.payload.name) return
    if (action.type === 'EDIT') showToast('Recipe updated!')
  }

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE', payload: { id } })
    showToast('Recipe deleted.', 'success')
  }

  const handleToggleStatus = (id) => {
    const recipe = recipes.find((r) => r.id === id)
    if (!recipe) return
    const order = ['favorite', 'toTry', 'madeBefore']
    const idx = order.indexOf(recipe.status)
    const next = order[(idx + 1) % 3]
    dispatch({ type: 'TOGGLE_STATUS', payload: { id, status: next } })
    showToast(`Marked as ${STATUS_OPTIONS.find((s) => s.id === next)?.label}`)
  }

  const handleToggleShared = (id) => {
    dispatch({ type: 'TOGGLE_SHARED', payload: { id } })
    const recipe = recipes.find((r) => r.id === id)
    showToast(recipe?.shared ? 'Recipe unshared.' : 'Recipe shared to community!')
  }

  const getRecipeRating = useMemo(() => {
    return (recipeId) => {
      const r = reviews.filter((rev) => rev.recipeId === recipeId)
      if (r.length === 0) return { average: 0, count: 0 }
      const average = Math.round((r.reduce((a, x) => a + x.rating, 0) / r.length) * 10) / 10
      return { average, count: r.length }
    }
  }, [reviews])

  const handleAddReview = (payload) => {
    const user = MOCK_USERS.find((u) => u.id === currentUserId)
    dispatchReview({ type: 'ADD_REVIEW', payload: { ...payload, userId: currentUserId, reviewerName: user?.name || payload.reviewerName } })
    showToast('Review added!')
  }

  const handleToggleSelect = (recipeId) => {
    setSelectedRecipeIds((prev) => (prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]))
  }

  const handleCopyShoppingList = (ingredients) => {
    navigator.clipboard.writeText(ingredients.join('\n')).then(() => showToast('Copied to clipboard!')).catch(() => showToast('Copy failed', 'error'))
  }

  const userPlanner = planner[currentUserId] || {}
  const setPlannerSlot = (slotKey, recipeId) => {
    setPlanner((p) => ({ ...p, [currentUserId]: { ...(p[currentUserId] || {}), [slotKey]: recipeId } }))
  }

  const myRecipes = useMemo(() => recipes.filter((r) => r.userId === currentUserId), [recipes, currentUserId])

  const filteredByTab = useMemo(() => {
    if (activeTab === 'my') return recipes.filter((r) => r.userId === currentUserId)
    if (activeTab === 'shared') return recipes.filter((r) => r.userId === currentUserId && r.shared)
    return recipes.filter((r) => r.shared)
  }, [recipes, currentUserId, activeTab])

  const filtered = useMemo(() => {
    let list = filteredByTab
    const q = search.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisineType.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.toLowerCase().includes(q))
      )
    }
    if (filterStatus) list = list.filter((r) => r.status === filterStatus)
    list = list.filter((r) => r.prepTime <= maxPrepTime)
    return list
  }, [filteredByTab, search, filterStatus, maxPrepTime])

  const themeClass = dark ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'

  return (
    <div className={`min-h-screen ${themeClass}`}>
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar */}
        <aside className={`lg:w-72 border-b lg:border-b-0 lg:border-r shrink-0 ${dark ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-white/80'}`}>
          <div className="p-4 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold tracking-tight">Recipe Book</h1>
              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                className="rounded-lg p-2 hover:bg-white/10 transition-colors"
                title={dark ? 'Light mode' : 'Dark mode'}
                aria-label="Toggle theme"
              >
                {dark ? '☀️' : '🌙'}
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400 mb-2">Switch user</p>
              <div className="flex gap-2">
                {MOCK_USERS.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setCurrentUserId(u.id)}
                    className={`flex items-center justify-center w-10 h-10 rounded-full text-white font-semibold transition-all ${u.color} ${currentUserId === u.id ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-white scale-110' : 'opacity-80 hover:opacity-100'}`}
                    title={u.name}
                    aria-label={`Switch to ${u.name}`}
                  >
                    {u.avatar}
                  </button>
                ))}
              </div>
              <p className="text-sm mt-1 text-slate-400">{MOCK_USERS.find((u) => u.id === currentUserId)?.name}</p>
            </div>

            <nav className="flex lg:flex-col gap-1">
              {[
                { id: 'my', label: 'My Recipes', icon: '📚' },
                { id: 'shared', label: 'Shared', icon: '🔗' },
                { id: 'community', label: 'Community', icon: '🌐' },
                { id: 'planner', label: 'Meal Planner', icon: '📅' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left w-full transition-colors ${activeTab === t.id ? (dark ? 'bg-sky-600 text-white' : 'bg-sky-500 text-white') : dark ? 'hover:bg-slate-700' : 'hover:bg-slate-200'}`}
                >
                  <span>{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </nav>

            {activeTab !== 'planner' && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-400">Filters</p>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, ingredient, cuisine..."
                className={`w-full rounded-lg border px-3 py-2 text-sm ${dark ? 'bg-slate-700 border-slate-600 placeholder-slate-400' : 'bg-slate-100 border-slate-200'}`}
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-sm ${dark ? 'bg-slate-700 border-slate-600' : 'bg-slate-100 border-slate-200'}`}
              >
                <option value="">All statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
              <div>
                <label className="text-xs text-slate-400">Max prep time: {maxPrepTime} min</label>
                <input
                  type="range"
                  min="0"
                  max="120"
                  value={maxPrepTime}
                  onChange={(e) => setMaxPrepTime(Number(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none bg-slate-600 accent-sky-500"
                />
              </div>
            </div>
            )}
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {activeTab === 'planner' ? (
            <>
              <h2 className="text-2xl font-bold mb-6">Meal Planner</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[600px]">
                  <thead>
                    <tr className={dark ? 'border-slate-600' : 'border-slate-200'}>
                      <th className={`text-left py-2 px-2 border-b ${dark ? 'border-slate-600 text-slate-400' : 'border-slate-200 text-slate-600'}`}>Meal</th>
                      {DAYS.map((day) => (
                        <th key={day} className={`py-2 px-2 border-b text-center text-sm ${dark ? 'border-slate-600 text-slate-400' : 'border-slate-200 text-slate-600'}`}>{day.slice(0, 3)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MEAL_SLOTS.map((slot) => (
                      <tr key={slot} className={dark ? 'border-slate-600' : 'border-slate-200'}>
                        <td className={`py-2 px-2 border-b w-24 text-sm font-medium ${dark ? 'border-slate-600 text-slate-300' : 'border-slate-200 text-slate-600'}`}>{slot}</td>
                        {DAYS.map((day) => {
                          const slotKey = getSlotKey(day, slot)
                          const recipeId = userPlanner[slotKey]
                          const recipe = recipeId ? recipes.find((r) => r.id === recipeId) : null
                          return (
                            <td key={slotKey} className={`p-2 border-b align-top ${dark ? 'border-slate-600' : 'border-slate-200'}`}>
                              <div className={`min-h-[80px] rounded-lg border flex flex-col items-center justify-center p-2 ${dark ? 'border-slate-600 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}>
                                {recipe ? (
                                  <>
                                    <div className="flex items-center justify-between w-full gap-1">
                                      <span className="text-sm font-medium truncate flex-1" title={recipe.name}>{recipe.name}</span>
                                      <button type="button" onClick={() => setPlannerSlot(slotKey, null)} className="shrink-0 rounded p-0.5 text-slate-400 hover:text-red-400 hover:bg-red-500/20" aria-label="Remove">×</button>
                                    </div>
                                    <span className={`mt-1 px-2 py-0.5 rounded border text-xs ${getCuisineClass(recipe.cuisineType)}`}>{recipe.cuisineType}</span>
                                  </>
                                ) : (
                                  <button type="button" onClick={() => setPlannerPickerSlot(slotKey)} className="text-sm text-slate-500 hover:text-sky-400 transition-colors">+ Add Recipe</button>
                                )}
                              </div>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold">
                  {activeTab === 'my' && 'My Recipes'}
                  {activeTab === 'shared' && 'Shared by me'}
                  {activeTab === 'community' && 'Community'}
                </h2>
                <div className="flex items-center gap-2 flex-wrap">
                  {activeTab === 'my' && (
                    <button type="button" onClick={handleAdd} className="rounded-xl px-4 py-2 bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition-colors shrink-0">
                      + Add Recipe
                    </button>
                  )}
                  {selectedRecipeIds.length > 0 && (
                    <button type="button" onClick={() => setShoppingListOpen(true)} className="rounded-xl px-4 py-2 bg-amber-600 text-white font-medium hover:bg-amber-500 transition-colors shrink-0">
                      Generate Shopping List ({selectedRecipeIds.length})
                    </button>
                  )}
                </div>
              </div>

          {filtered.length === 0 ? (
            <EmptyState
              dark={dark}
              message={
                filteredByTab.length === 0
                  ? activeTab === 'my'
                    ? 'No recipes yet. Add one!'
                    : activeTab === 'shared'
                    ? "You haven't shared any recipes."
                    : 'No shared recipes in the community yet.'
                  : 'No recipes match your filters. Try adjusting search or filters.'
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  currentUserId={currentUserId}
                  dark={dark}
                  ratingInfo={getRecipeRating(recipe.id)}
                  selected={selectedRecipeIds.includes(recipe.id)}
                  onToggleSelect={handleToggleSelect}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleStatus={handleToggleStatus}
                  onToggleShared={handleToggleShared}
                />
              ))}
            </div>
          )}
            </>
          )}
        </main>
      </div>

      {modal && (
        <RecipeModal
          key={`${modal.mode}-${modal.recipe?.id ?? 'new'}`}
          mode={modal.mode}
          recipe={modal.recipe}
          currentUserId={currentUserId}
          currentUserName={MOCK_USERS.find((u) => u.id === currentUserId)?.name}
          reviews={reviews}
          onClose={handleCloseModal}
          onSave={handleSave}
          onEdit={(r) => setModal({ mode: 'edit', recipe: r })}
          onDelete={handleDelete}
          onAddReview={handleAddReview}
          dark={dark}
        />
      )}

      {shoppingListOpen && (
        <ShoppingListModal
          recipeIds={selectedRecipeIds}
          recipes={recipes}
          onClose={() => setShoppingListOpen(false)}
          onCopy={handleCopyShoppingList}
          dark={dark}
        />
      )}

      {plannerPickerSlot && (
        <RecipePickerModal
          recipes={myRecipes}
          onSelect={(recipeId) => { setPlannerSlot(plannerPickerSlot, recipeId); setPlannerPickerSlot(null); }}
          onClose={() => setPlannerPickerSlot(null)}
          dark={dark}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  )
}
