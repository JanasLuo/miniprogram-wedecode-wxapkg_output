$gwx49_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_1 || [];
function gz$gwx49_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_1=true;
var x=['./pages/jump/secondjump/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jump/secondjump/index.wxml'] = [$gwx49_XC_1, './pages/jump/secondjump/index.wxml'];else __wxAppCode__['pages/jump/secondjump/index.wxml'] = $gwx49_XC_1( './pages/jump/secondjump/index.wxml' );
	;__wxRoute = "pages/jump/secondjump/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jump/secondjump/index.js";define("pages/jump/secondjump/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}var o=require("../../../bases/page"),t=require("../../../common/navigator"),a=require("./common/api"),n=e(require("./common/stream-constants")),r=require("./common/zwReport"),s=require("./common/rdReport"),c=e(require("./common/utils.js")),u=require("../../../common/fe_report/drasdk.js");new o.JDPage({data:{channelCode:null,status:0,showCount:0},onLoad:function(e){if(r.ZwReport.pv({pparam:{channelCode:e.channelCode||"",encode_url:e.encode_url||""}}),e.channelCode)this.data.channelCode=e.channelCode,this.requirePage();else if(e.encode_url)c.customJumpTo(e.encode_url);else{console.log("中转页未携带渠道码参数 ",e),this.goHome();try{(0,u.draCustomErrorReport)({opId:2,message:"自定义异常: 中转页未携带渠道码参数 "+c.convertToString(e)})}catch(e){console.log(e)}}},onShow:function(){this.data.showCount?this.goHome():this.data.showCount=this.data.showCount+1},onReady:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshPage()},refreshPage:function(){this.changeStatus(0),this.requirePage()},requirePage:function(){var e=this;(0,u.draCustomInitReport)({opId:3}),(0,a.queryPageParams)({channelcode:this.data.channelCode}).then(function(o){if(0==o.code&&0==o.subCode)if(o.data&&o.data.pagePath)e.sortAndJump(o.data);else{e.changeStatus(2),(0,s.exposePtag)("139150.49.3"),e.pageStatusExpo(2);try{(0,u.draCustomErrorReport)({opId:3,channelCode:e.data.channelCode,code:0,subCode:0,message:"自定义异常: 未找到最终落地页 "+c.convertToString(o.data)})}catch(e){console.log(e)}}else{e.changeStatus(2),(0,s.exposePtag)("139150.49.2"),e.pageStatusExpo(1);try{(0,u.draCustomErrorReport)({opId:3,channelCode:e.data.channelCode,code:o.code||-1,subCode:o.subCode||-1,message:"自定义异常: 接口查询异常 "+c.convertToString(o)})}catch(e){console.log(e)}}wx.stopPullDownRefresh()}).catch(function(o){console.log("%c queryPageParams: ","color: red;",o),e.changeStatus(1),(0,s.exposePtag)("139150.49.4"),e.pageStatusExpo(3),wx.stopPullDownRefresh();try{(0,u.draCustomErrorReport)({opId:3,channelCode:e.data.channelCode,code:-2,subCode:-2,message:"自定义异常: 网络异常 "+c.convertToString(o)})}catch(e){console.log(e)}})},sortAndJump:function(e){var o=e||{},a=o.pagePath+"?"+o.pageParam;(0,t.goto)(a),(0,s.exposePtag)("139150.49.1"),this.pageStatusExpo(0)},changeStatus:function(e){this.setData({status:e})},goHome:function(){(0,t.goto)("/pages/index/index")},clickBtn:function(){this.goHome(),r.ZwReport.click({eid:n.HOME_CLICK,eparam:{channelCode:this.data.channelCode||""}})},pageStatusExpo:function(e){r.ZwReport.exposure({eid:n.STATUS_EXPO,eparam:{channelCode:this.data.channelCode||"",status:e}})}});
},{isPage:true,isComponent:true,currentFile:'pages/jump/secondjump/index.js'});require("pages/jump/secondjump/index.js");