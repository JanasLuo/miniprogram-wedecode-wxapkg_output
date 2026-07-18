$gwx_XC_166=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_166 || [];
function gz$gwx_XC_166_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_166_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_166_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_166_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'error']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_166_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_166_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_166=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_166=true;
var x=['./pages/settled/stepTwo/stepTwo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_166_1()
var oBUB=_mz(z,'toptips',['msg',0,'show',1],[],e,s,gg)
_(r,oBUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_166";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_166();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/settled/stepTwo/stepTwo.wxml'] = [$gwx_XC_166, './pages/settled/stepTwo/stepTwo.wxml'];else __wxAppCode__['pages/settled/stepTwo/stepTwo.wxml'] = $gwx_XC_166( './pages/settled/stepTwo/stepTwo.wxml' );
	;__wxRoute = "pages/settled/stepTwo/stepTwo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/settled/stepTwo/stepTwo.js";define("pages/settled/stepTwo/stepTwo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=o(require("async-validator")),t=o(require("@/storage/StorageVar")),r=require("./template");function o(e){return e&&e.__esModule?e:{default:e}}var i=getApp(),l=new a.default({personalProfile:{required:!0,message:"请输入个人介绍"},personalHonor:{required:!0,message:"请输入个人成绩"},courseMaterial:{required:!0,message:"请输入课程信息"},teachingMaterial:{required:!0,message:"请输入教学内容"}});Page({data:{error:"",form:{personalProfile:"",personalHonor:"",courseMaterial:"",teachingMaterial:""},rejectFields:[],personalProfileTemplate:r.personalProfileTemplate,personalHonorTemplate:r.personalHonorTemplate,courseMaterialTemplate:r.courseMaterialTemplate,teachingMaterialTemplate:r.teachingMaterialTemplate},onLoad:function(){var e=wx.getStorageSync(t.default.SETTLED)||{};e.two?this.setData(e.two):this.initializeForm()},initializeForm:function(){if(i.globalData.coachApplyForm.source){var e=i.globalData.coachApplyForm.source,a=e.personalProfile,t=e.personalHonor,r=e.courseMaterial,o=e.teachingMaterial,l=e.status,n=e.rejectFields;this.setData({"form.personalProfile":a||"","form.personalHonor":t||"","form.courseMaterial":r||"","form.teachingMaterial":o||"",rejectFields:3===l?n:[]})}},removeRejectFields:function(e){for(var a=this.data.rejectFields,t=0;t<e.length;t++){var r=a.indexOf(e[t]);-1!==r&&a.splice(r,1)}this.setData({rejectFields:a})},onEdit:function(e){var a=this,t=e.currentTarget.dataset,r=t.field,o=t.title,i=t.template,l={field:r,title:o,value:this.data.form[r]||i};wx.navigateTo({url:"/pages/edit/edit",events:{save:function(e){var t=e.field,r=e.value;a.updateTextareaValue(t,r)},cancel:function(){}},success:function(e){e.eventChannel.emit("acceptDataFromOpenerPage",l)}})},updateTextareaValue:function(a,t){this.setData(e({},"form."+a,t)),this.removeRejectFields([a])},onNextStep:function(){var e=this;l.validate(this.data.form).then((function(){i.globalData.coachApplyForm.data=Object.assign(i.globalData.coachApplyForm.data,e.data.form),wx.navigateTo({url:"/pages/settled/stepThree/stepThree"})})).catch((function(a){var t=a.errors;console.log(t,"errors"),e.setData({error:t[0].message})}))},onShow:function(){},onHide:function(){},onUnload:function(){this.setData({error:""});var e=wx.getStorageSync(t.default.SETTLED)||{};e.two=this.data,delete e.two.__webviewId__,wx.setStorageSync(t.default.SETTLED,e)}});
},{isPage:true,isComponent:true,currentFile:'pages/settled/stepTwo/stepTwo.js'});require("pages/settled/stepTwo/stepTwo.js");