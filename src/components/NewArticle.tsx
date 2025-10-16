import './newArticle.css';
import { useForm } from 'react-hook-form';

export default function NewArticle() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    // Имитация отправки данных
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Данные формы:', data);
    alert('Статья успешно добавлена!');
    reset();
  };

  return (
    <section className="newArticleSection">
      <div className='wrapperArticle'>
        <div className="articleHeader">
          <h1>Добавить статью</h1>
        </div>
        
        <form className="articleForm" onSubmit={handleSubmit(onSubmit)}>
          <div className="formGroup">
            <label htmlFor="title">Название статьи</label>
            <input
              id="title"
              className="formInput"
              placeholder="Введите название статьи"
              type="text"
              {...register("title", { 
                required: "Название статьи обязательно",
                minLength: {
                  value: 3,
                  message: "Минимум 3 символа"
                },
                maxLength: {
                  value: 100,
                  message: "Максимум 100 символов"
                }
              })}
            />
            {errors.title && (
              <span className="error" style={{
                color: '#e53e3e',
                fontSize: '0.875rem',
                marginTop: '5px',
                display: 'block'
              }}>
                {errors.title.message}
              </span>
            )}
          </div>

          <div className="formGroup">
            <label htmlFor="comment">Комментарий</label>
            <textarea
              id="comment"
              className="formInput"
              placeholder="Введите комментарий к статье"
              rows="4"
              {...register("comment", { 
                required: "Комментарий обязателен",
                minLength: {
                  value: 10,
                  message: "Минимум 10 символов"
                },
                maxLength: {
                  value: 500,
                  message: "Максимум 500 символов"
                }
              })}
            />
            {errors.comment && (
              <span className="error" style={{
                color: '#e53e3e',
                fontSize: '0.875rem',
                marginTop: '5px',
                display: 'block'
              }}>
                {errors.comment.message}
              </span>
            )}
          </div>

          <button 
            type="submit" 
            className="submitButton"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Отправка...' : 'Добавить статью'}
          </button>
        </form>
      </div>
    </section>
  );
}