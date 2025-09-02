pipeline {
  agent any
  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }
    stage('Test') {
      steps {
        sh 'npm test'
      }
    }
    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }
    stage('Docker Build') {
      steps {
        sh 'docker build -t pages-router-app .'
      }
    }
    stage('Docker Run') {
      steps {
        sh 'docker run -p 3000:3000 pages-router-app'
      }
    }
  }
}
