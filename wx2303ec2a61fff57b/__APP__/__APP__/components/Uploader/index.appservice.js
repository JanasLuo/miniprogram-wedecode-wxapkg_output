$gwx_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_29 || [];
function gz$gwx_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAfterRead'])
Z([3,'onBeforeRead'])
Z([3,'onDelete'])
Z([3,'onOversize'])
Z([[7],[3,'fileList']])
Z([3,'aspectFill'])
Z([[7],[3,'maxCount']])
Z([[7],[3,'maxSize']])
Z([[7],[3,'multiple']])
Z([[7],[3,'previewSize']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_29=true;
var x=['./components/Uploader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_29_1()
var oJG=_mz(z,'van-uploader',['useBeforeRead',-1,'bind:after-read',0,'bind:before-read',1,'bind:delete',1,'bind:oversize',2,'fileList',3,'imageFit',4,'maxCount',5,'maxSize',6,'multiple',7,'previewSize',8],[],e,s,gg)
_(r,oJG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Uploader/index.wxml'] = [$gwx_XC_29, './components/Uploader/index.wxml'];else __wxAppCode__['components/Uploader/index.wxml'] = $gwx_XC_29( './components/Uploader/index.wxml' );
	;__wxRoute = "components/Uploader/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/Uploader/index.js";define("components/Uploader/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/createForOfIteratorHelper");require("../../@babel/runtime/helpers/Arrayincludes");var a,i=require("@/utils/common"),l=(a=require("./props"))&&a.__esModule?a:{default:a};var s=require("@/config/env").API_URL+"/proxy/generic-server/api/fileUpload/v1/tempFileUpload";Component({properties:l.default,data:{},methods:{onBeforeRead:function(e){var t=e.detail,a=t.file,i=t.callback,l=this.data.fileType;if(this.data.multiple)return i(!0);if(l&&"string"==typeof l){var s=a.url.substring(a.url.lastIndexOf(".")+1).toLowerCase(),r=l.split("|");r.includes(s)||(wx.showModal({content:"只支持上传格式为 "+r.join("，")+" 的文件",showCancel:!1}),i(!1))}i(!0)},handleUploadSuccess:function(e,t,a){t.status="done",t.message="上传成功",t.path=e;var i=this.data.fileList,l=void 0===i?[]:i;l[a]=t,this.setData({fileList:l}),this.triggerEvent("change",{fileList:l})},handleUploadFail:function(e,t){e.status="failed",e.message="上传失败";var a=this.data.fileList,i=void 0===a?[]:a;i[t]=e,this.setData({fileList:i})},onAfterRead:function(e){var a=e.detail.file;if("[object Array]"===Object.prototype.toString.call(a)){var i,l=t(a);try{for(l.s();!(i=l.n()).done;){var s=i.value;this.upload(s)}}catch(e){l.e(e)}finally{l.f()}}else this.upload(a)},upload:function(t){var a=this;t.status="uploading",t.message="上传中...";var i=this.data.fileList;i.push(e({},t));var l=i.length-1;this.setData({fileList:i}),wx.uploadFile({header:{"Content-Type":"multipart/form-data","Auth-Token":wx.getStorageSync("authToken"),Appname:"APP",Channelname:"WECHAT_APPLET"},url:this.data.notLogin?s+"/nL":s,filePath:t.url,name:"file",formData:{},success:function(e){var i=JSON.parse(e.data);0==i.code&&i.data?a.handleUploadSuccess(i.data,t,l):a.handleUploadFail(t,l)},fail:function(){a.handleUploadFail(t,l)}})},onDelete:function(e){var t=e.detail.index,a=this.data.fileList;a.splice(t,1),this.setData({fileList:a}),this.triggerEvent("change",{fileList:a})},onOversize:function(){wx.showModal({content:"文件大小不能超过 "+(0,i.byteConvert)(this.data.maxSize),showCancel:!1})}}});
},{isPage:false,isComponent:true,currentFile:'components/Uploader/index.js'});require("components/Uploader/index.js");