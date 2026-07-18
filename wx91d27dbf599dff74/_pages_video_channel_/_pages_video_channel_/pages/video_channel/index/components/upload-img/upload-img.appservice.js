$gwx11_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_17 || [];
function gz$gwx11_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_17=true;
var x=['./pages/video_channel/index/components/upload-img/upload-img.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_17_1()
var cBE=_n('live-loading')
_rz(z,cBE,'show',0,e,s,gg)
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = [$gwx11_XC_17, './pages/video_channel/index/components/upload-img/upload-img.wxml'];else __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = $gwx11_XC_17( './pages/video_channel/index/components/upload-img/upload-img.wxml' );
	;__wxRoute = "pages/video_channel/index/components/upload-img/upload-img";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/upload-img/upload-img.js";define("pages/video_channel/index/components/upload-img/upload-img.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),i=require("../../../../../common/utils"),o=require("../../../common/log"),a=require("../../../common/object"),s=require("../../../../../common/fe_report/usability");new e.JDComponent({properties:{videoId:{type:String,value:""},actId:{type:String,value:""},endTime:{type:String,value:""}},data:{showLoading:!1},created:function(){this.triggerEventFun=(0,i.debounce)(this.triggerEventFun,200)},methods:{showLoading:function(){var e=this.data.showLoading,t=void 0!==e&&e;t||this.setData({showLoading:!0})},hideLoading:function(){var e=this.data.showLoading;void 0!==e&&e&&this.setData({showLoading:!1})},clickReport:function(e,t){var i=this.data,a=i.actId,s=void 0===a?"":a,n=i.videoId,r=void 0===n?"":n;o.ZwReport.click({eid:e,event:t,pageId:"W_jdgwxcx_video",eparam:{contentid:r||"",activityid:s||""}})},triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},triggerRes:function(e){this.triggerEventFun("uploadstatus",{status:e,type:"bubblePush"})},onClose:function(e){this.clickReport("W_jdgwxcx_videofans_pictureCancel",e),this.triggerRes(0)},onUploadImgXcx:function(e){this.clickReport("W_jdgwxcx_videofans_pictureUpload",e);var t=this;wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album"],success:function(e){if(/(ok|cancel)$/.test(e.errMsg)&&e.tempFilePaths[0]){var i=e.tempFilePaths[0]||"";t.toBase64Xcx(i)}else t.triggerRes(2),t.showToast("选取图片失败，请重新选取~")},fail:function(e){t.triggerRes(2),t.showToast("选取图片失败，请重新选取~~")}})},toBase64Xcx:function(e){var t=this;this.showLoading(),wx.getFileSystemManager().readFile({filePath:e,encoding:"base64",success:function(e){t.uploadByApi(e.data)},fail:function(e){t.hideLoading(),t.triggerRes(2),t.showToast("选取图片失败，请重新选取!~")}})},uploadByApi:function(e){var i=this,o=this.data,a=o.endTime,s=void 0===a?"":a,n=o.actId,r=void 0===n?"":n;t.default.uploadImage(e,s).then(function(e){var t=e||{},o=t.code,a=void 0===o?1:o,s=t.subCode,n=void 0===s?1:s,d=t.data,c=void 0===d?"":d,u=t.message,g=void 0===u?"":u;0==a&&0==n&&c?i.authFans(c,r):(i.hideLoading(),i.triggerRes(2),i.showToast(g||"上传失败，请再试一次~"))}).catch(function(e){i.hideLoading(),i.triggerRes(2),i.showToast("上传失败，请再试一次!~")})},authFans:function(e,i){var o=this,n={imageUrl:e,activityId:i};t.default.authFansRes(n).then(function(e){var t=e||{},i=t.code,r=void 0===i?1:i,d=t.subCode,c=void 0===d?1:d,u=t.message,g=void 0===u?"":u,h=t.data,v=void 0!==h&&h;0==r&&0==c&&v?o.triggerRes(1):((0,s.umpBiz)({bizid:1489,operation:28,result:500,message:"AuthFansError："+(0,a.convertToString)({data:v,code:r,message:g,subCode:c,params:n})}),o.triggerRes(2),o.showToast(g||"识别失败，请检查截图!~")),o.hideLoading()}).catch(function(e){(0,s.umpBiz)({bizid:1489,operation:28,result:404,message:"AuthFansError："+(0,a.convertToString)({params:n,error:(0,a.getCodeAndMessage)(e)})}),o.showToast("识别失败，请检查截图~~"),o.triggerRes(2),o.hideLoading()})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/upload-img/upload-img.js'});require("pages/video_channel/index/components/upload-img/upload-img.js");