$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./package2/components/welfareCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/welfareCard/index.wxml'] = [$gwx6_XC_14, './package2/components/welfareCard/index.wxml'];else __wxAppCode__['package2/components/welfareCard/index.wxml'] = $gwx6_XC_14( './package2/components/welfareCard/index.wxml' );
	;__wxRoute = "package2/components/welfareCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/welfareCard/index.js";define("package2/components/welfareCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};function a(t){var e=parseInt(t/1e3),a=0,i=0,c=0;return e>60&&(a=parseInt(e/60),e=parseInt(e%60),a>60&&(i=parseInt(a/60),a=parseInt(a%60),i>24&&(c=parseInt(i/24),i=parseInt(i%24)))),"".concat(c>0?c+"天 ":"").concat(n(i),"：").concat(n(a),"：").concat(n(e))}function n(t){return t<10?"0"+t:t}Component({properties:{cardObj:{type:Object,observer:function(t,e){var n=this;if(t&&t.endTime){t.minPrice=(t.minPrice/1e4).toFixed(2),t.maxPrice=(t.maxPrice/1e4).toFixed(2);var i=function(t){var e=t.indexOf("T"),a=(t.indexOf("Z"),t.substr(0,e)),n=t.substr(e+1,8),i=a+" "+n;i=i.replace(/-/g,"/");var c=28800+(c=(c=(c=new Date(Date.parse(i))).getTime())/1e3);return 1e3*c}(t.today),c=t.endTime.replace(/-/g,"/"),o=(c=parseInt(Date.parse(c)))-i;n.setData({cardObj:t,oldTimeout:o,countdown:a(o)}),n.data.timername||setTimeout((function(){n.countdownFuc()}),500)}}}},data:{countdown:"00:00:00",timername:"",hidden:!1},lifetimes:{attached:function(){},detached:function(){clearTimeout(this.data.timername)}},pageLifetimes:{show:function(){},hide:function(){},resize:function(t){}},methods:{toNext:(0,e.default)((function(t){var e=t.currentTarget.dataset.obj;try{var a={topicId:e.topicId,topicName:e.topicName};a=JSON.stringify(a),getApp().ah_stat().Event.stat("evt","click","auto_selection_brandlist_special_activitylist_click",a)}catch(t){console.warn(t)}var n=e.topicUrl,i=(new Date).getTime();n=n.indexOf("?")>-1?"".concat(n,"&platform=3&insideLinkidId=xs_wxapp_9999999999_WXZJXCXXCPPLBHDRK_0000_h18uQiVp&timer=").concat(i):"".concat(n,"?platform=3&insideLinkidId=xs_wxapp_9999999999_WXZJXCXXCPPLBHDRK_0000_h18uQiVp&timer=").concat(i),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(n))})}),500),countdownFuc:function(){var t=this,e=this;e.data.timername=setTimeout((function(){try{var n=e.data.oldTimeout-1e3;n<=999?(clearTimeout(e.data.timername),e.data.timername="",e.setData({hidden:!0})):e.setData({hidden:!1}),e.setData({oldTimeout:n,countdown:a(n)}),t.countdownFuc()}catch(t){}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/welfareCard/index.js'});require("package2/components/welfareCard/index.js");