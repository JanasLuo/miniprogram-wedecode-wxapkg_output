$gwx5_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_11 || [];
function gz$gwx5_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'video']],[3,'show']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_11=true;
var x=['./package/component/topic/video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_11_1()
var o0B=_v()
_(r,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/video/index.wxml'] = [$gwx5_XC_11, './package/component/topic/video/index.wxml'];else __wxAppCode__['package/component/topic/video/index.wxml'] = $gwx5_XC_11( './package/component/topic/video/index.wxml' );
	;__wxRoute = "package/component/topic/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/video/index.js";define("package/component/topic/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../utils/debounce.js")),t=i(require("../../../../requests/request.js"));function i(e){return e&&e.__esModule?e:{default:e}}var a="";function o(e){e.setData({bufferShow:!0}),clearTimeout(a),a=setTimeout((function(){e.setData({bufferShow:!1,"video.playing":!0})}),300)}Component({properties:{clickplay:{type:Boolean,value:!1},videotype:{type:String,value:""},videoid:{type:Number,value:0},video:{type:Object,value:{show:!0},observer:function(e,t){this.data.clickplay&&"small"!=this.data.videotype&&this.__getExplainVideoUrl(e)}}},data:{videoSrc:""},methods:{jumpToVideo:(0,e.default)((function(e){var t=this.data,i=t.videotype,a=t.videoid,o=t.video;t.clickplay?"small"!==i?this.tapPlayer(o):wx.navigateTo({url:"/detailpackage/pages/littlevideo/index?id=".concat(a)}):this.triggerEvent("click")}),300),__getExplainVideoUrl:function(e){if("small"!==this.data.videotype&&e.mid){var i=this,a={data:{mid:e.mid}};t.default.getVideoSrc(a).then((function(e){var t=e.mediainfos[0];i.setData({videoSrc:t.copies[t.copies.length-1].playurl},(function(){i.tapPlayer(t)}))}))}},tapPlayer:function(e){var t=this;new Promise((function(e,t){try{var i=wx.getStorageSync("checkWifi");i&&1!==i?t():wx.getNetworkType({success:function(i){var a=i.networkType;"wifi"!==a&&"none"!==a?e():t()},fail:function(){t()}})}catch(e){t()}})).then((function(){wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(i){i.confirm?(wx.setStorage({key:"checkWifi",data:2}),t.setData({isplay:!0,videoSrc:e.copies[0].playurl},(function(){o(t)}))):wx.setStorage({key:"checkWifi",data:1})}})})).catch((function(){t.setData({isplay:!0},(function(){o(t)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/video/index.js'});require("package/component/topic/video/index.js");