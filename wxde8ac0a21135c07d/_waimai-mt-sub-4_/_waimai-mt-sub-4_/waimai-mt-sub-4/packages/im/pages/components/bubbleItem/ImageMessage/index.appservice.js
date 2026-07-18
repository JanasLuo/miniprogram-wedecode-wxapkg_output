$gwx69_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_2 || [];
function gz$gwx69_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickAvatar'])
Z([[7],[3,'cardMap']])
Z([[7],[3,'category']])
Z([[7],[3,'msg']])
Z([[7],[3,'msgReadMap']])
Z([3,'handleLongPress'])
Z([3,'handleTap'])
Z([3,'img'])
Z([[7],[3,'imgSizeMode']])
Z([[7],[3,'url']])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_2=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_2_1()
var a6B=_mz(z,'msgContainerNoBorder',['bind:clickAvatar',0,'cardMap',1,'category',1,'msg',2,'msgReadMap',3],[],e,s,gg)
var t7B=_mz(z,'image',['bind:longpress',5,'bind:tap',1,'class',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(a6B,t7B)
_(r,a6B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.wxml'] = [$gwx69_XC_2, './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.wxml'] = $gwx69_XC_2( './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.js";define("waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),t=n.Component,e=n.wx;require("../../../../runtime.js"),require("../behaviors/message.js"),function(){var n={id:665,ids:[665]};n.modules={8178:function(){},5615:function(){},9495:function(n,i,o){var r=o(8061),a="dj-5eea90bd8965cd7d",s=function(n){var t,e,i;return"B"===(null===(t=global)||void 0===t||null===(e=t.mmb)||void 0===e||null===(i=e.abtest)||void 0===i?void 0:i.getCache("wxapp_im_img_size_change"))&&n?"":"heightFix"};t({behaviors:[r.Z],properties:{},data:{url:"",original:"",imgSizeMode:"heightFix",width:176,height:234},observers:{"msg.body":function(n){var t,i,o=this,r=n.original,a=n.token;n.original!==this.data.original&&(null===(t=global)||void 0===t||null===(i=t.IM_Message)||void 0===i||i.getDxFileUrl(r,a).then((function(t){var e=o.getImgSize(n.original);o.setData({url:t,original:n.original,imgSizeMode:s(e)})})).catch((function(n){console.log("[IM get image url error]:",n),e.showToast({icon:"none",title:"播放失败"})})))}},methods:{handleTap:function(){var n=this.data.url;n&&e.previewImage({_mt:{sceneToken:"dj-863dd469111d6822"},urls:[n]})},getImgSize:function(n){var t,e,i;if("B"!==(null===(t=global)||void 0===t||null===(e=t.mmb)||void 0===e||null===(i=e.abtest)||void 0===i?void 0:i.getCache("wxapp_im_img_size_change"))||!n||n.split("?").length<2)return!1;for(var o=0,r=0,a=n.split("?")[1].split("&"),s=0;s<a.length;s++){var u=a[s].split("=");u.length>=2&&("w"===u[0]&&u[1]?o=u[1]:"h"===u[0]&&u[1]&&(r=u[1]))}return!(!o||!r||(this.setData({width:234*o/r}),0))},handleLongPress:function(){!function(n){new Promise((function(n,t){e.getSetting({_mt:{sceneToken:a},success:function(i){i.authSetting["scope.writePhotosAlbum"]?n(!0):e.authorize({scope:"scope.writePhotosAlbum",_mt:{sceneToken:a},success:function(){n(!0)},fail:function(n){t(n)}})},fail:function(n){t(n)}})})).then((function(){return function(n){return new Promise((function(t,i){e.downloadFile({url:n,success:function(n){200===n.statusCode?t(n.tempFilePath):i()}})}))}(n)})).then((function(n){return function(n){return new Promise((function(t,i){e.saveImageToPhotosAlbum({_mt:{sceneToken:a},filePath:n,success:function(){t()},fail:function(n){i(n)}})}))}(n)})).then((function(){e.showToast({icon:"none",title:"保存成功"})})).catch((function(n){console.log("[IM authorize error]:",n),e.showToast({icon:"none",title:"保存失败"})}))}(this.data.url)},clickAvatar:function(){this.triggerEvent("clickAvatar")}}})},6403:function(n){n.exports={}}};var i=require("../../../../runtime.js");i.C(n);var o=function(n){return i(i.s=n)};i.X(0,[826],(function(){return o(9495),o(8178),o(6403),o(5615)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.js'});require("waimai-mt-sub-4/packages/im/pages/components/bubbleItem/ImageMessage/index.js");