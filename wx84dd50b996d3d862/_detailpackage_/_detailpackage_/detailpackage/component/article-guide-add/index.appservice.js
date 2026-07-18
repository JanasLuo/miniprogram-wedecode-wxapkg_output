$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./detailpackage/component/article-guide-add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-guide-add/index.wxml'] = [$gwx7_XC_2, './detailpackage/component/article-guide-add/index.wxml'];else __wxAppCode__['detailpackage/component/article-guide-add/index.wxml'] = $gwx7_XC_2( './detailpackage/component/article-guide-add/index.wxml' );
	;__wxRoute = "detailpackage/component/article-guide-add/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-guide-add/index.js";define("detailpackage/component/article-guide-add/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=i(require("../../../requests/request")),n=i(require("../../../utils/debounce"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{seriesid:{type:[Number,String],value:0,observer:function(e){e&&this.getGroupenter()}},biztype:{type:Number,value:0}},data:{groupInfo:null},methods:{getGroupenter:function(){var n=this;return r(e().mark((function r(){var i,u,a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=n.data.seriesid){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,u={seriesid:i},e.next=7,t.default.getGroupenter({data:u});case 7:if(a=e.sent,console.log("res",a),!(0!=a.returncode||a.result.count<=0)&&a.result.list[0]&&a.result.list[0].groupQrCode){e.next=11;break}throw a;case 11:s=a.result,n.setData({groupInfo:s.list[0]}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(3),console.error("获取群二维码-error",e.t0),n.setData({groupInfo:null});case 19:case"end":return e.stop()}}),r,null,[[3,15]])})))()},groupTap:(0,n.default)((function(){var e=this.data,r=e.biztype,t=e.seriesid;try{var n="article";[3,14].indexOf(r)>-1&&(n="video"),getApp().AH_STAT.Event.stat("evt","click","auto_".concat(n,"_page_joinchat_click"),{typeid:1,seriesid:t,objectid:0,cityid:0})}catch(e){console.error(e)}wx.navigateTo({url:"/publicPackage/pages/guide-group-code/index?seriesid=".concat(t,"&cityid=0")})}),200)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-guide-add/index.js'});require("detailpackage/component/article-guide-add/index.js");