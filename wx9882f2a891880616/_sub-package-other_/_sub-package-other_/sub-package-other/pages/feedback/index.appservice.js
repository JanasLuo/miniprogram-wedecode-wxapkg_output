$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'填写反馈内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./sub-package-other/pages/feedback/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var cAB=_n('navbar')
_rz(z,cAB,'title',0,e,s,gg)
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-other/pages/feedback/index.wxml'] = [$gwx4_XC_1, './sub-package-other/pages/feedback/index.wxml'];else __wxAppCode__['sub-package-other/pages/feedback/index.wxml'] = $gwx4_XC_1( './sub-package-other/pages/feedback/index.wxml' );
	;__wxRoute = "sub-package-other/pages/feedback/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-other/pages/feedback/index.js";define("sub-package-other/pages/feedback/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5343],{v1Cx:function(e,a,t){var n=t("r7nm"),i=t("3+UJ"),o=getApp();Page({data:{content:"",networkType:"",_images:[]},onLoad:function(){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},onReady:function(){var e=this;wx.getNetworkType().then((function(a){e.setData({networkType:a.networkType})}))},handleInput:function(e){this.setData({content:e.detail.value})},handleAlbum:function(){var e=this;if(this.data._images.length>=6)return(0,i.CF)("最多选择6张照片"),!1;wx.chooseMedia({count:6-this.data._images.length,sizeType:["original","compressed"],sourceType:["album"],mediaType:["image"],success:function(a){var t=a.tempFiles;if(t)for(var n=0,i=t;n<i.length;n++){var o=i[n];e.handleUpload(o.tempFilePath)}}})},handleUpload:function(e){var a=this;o.login.getSession((function(t){var n=[];for(var o in t)n.push(o+"="+t[o]);wx.uploadFile({url:"https://"+(i.OB.isPre?"pre-stream-upload":"stream-upload")+".goofish.com/api/upload.api?floderId=0&appkey=fleamarket&_input_charset=utf-8",filePath:e,name:"file",formData:{"content-type":"multipart/form-data",appkey:"fleamarket",bizCode:"fleamarket",floderId:"0",name:"fileFromAlbum"},header:{cookie:n.join("; "),"content-type":"multipart/form-data"},success:function(e){var t=null==e?void 0:e.data,n=((0,i.As)(t)||{}).object,o=((void 0===n?{}:n)||{}).url,r=a.data._images;r.push(o),a.setData({_images:r})},fail:function(e){},complete:function(e){}})}))},handleConfirm:function(){var e=i.OB.systemInfo,a=i.OB.accountInfo;(0,i.Up)({api:"mtop.taobao.idle.wx.feedback.add",v:"1.0",showErrorToast:!0,data:{content:this.data.content,appType:(0,n.D)()?"fleamarket_android":"fleamarket_ios",appkey:(0,n.D)()?"21407387":"12431167",networkString:this.data.networkType,ttid:a.miniProgram.version,imageAddrs:this.data._images.join(","),extra:{source:"weixin",systemInfo:e,accountInfo:a}}}).then((function(e){(0,i.CF)("提交成功，谢谢您的反馈"),setTimeout((function(){wx.navigateBack()}),100)}))},handleImageDel:function(e){var a=(e.currentTarget||{}).dataset.index,t=this.data._images;t.splice(a,1),this.setData({_images:t})},handlePreviewImage:function(e){var a=(e.currentTarget||{}).dataset.index;wx.previewImage({current:this.data._images[a],urls:this.data._images})}})}},function(e){e.O(0,[9986,2993],(function(){return"v1Cx",e(e.s="v1Cx")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-other/pages/feedback/index.js'});require("sub-package-other/pages/feedback/index.js");