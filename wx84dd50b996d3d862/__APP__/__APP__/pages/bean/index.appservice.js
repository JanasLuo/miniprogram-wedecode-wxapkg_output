$gwx_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_82 || [];
function gz$gwx_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'全部工具'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[6],[[7],[3,'welfareBean']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_82=true;
var x=['./pages/bean/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_82_1()
var fGT=e_[x[0]].i
var hIT=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hIT)
_ai(fGT,x[1],e_,x[0],2,2)
var oJT=_v()
_(r,oJT)
var cKT=_oz(z,4,e,s,gg)
var oLT=_gd(x[0],cKT,e_,d_)
if(oLT){
var lMT=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oJT.wxXCkey=3
oLT(lMT,lMT,oJT,gg)
gg.f=cur_globalf
}
else _w(cKT,x[0],3,14)
var cHT=_v()
_(r,cHT)
if(_oz(z,5,e,s,gg)){cHT.wxVkey=1
}
cHT.wxXCkey=1
fGT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bean/index.wxml'] = [$gwx_XC_82, './pages/bean/index.wxml'];else __wxAppCode__['pages/bean/index.wxml'] = $gwx_XC_82( './pages/bean/index.wxml' );
	;__wxRoute = "pages/bean/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bean/index.js";define("pages/bean/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../requests/request.js")),t=r(require("../../utils/debounce.js")),a=r(require("../../utils/util.js")),n=(r(require("../../utils/dayjs")),require("../home/hepler/home.js"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1,selBean:[],useBean:[],buyBean:[],welfareBean:[]},onLoad:function(t){var a=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_home_beans_pv");var r={data:{cid:"wxcar",status:0}};e.default.getHomePageBean(r).then((function(e){if(0===e.returncode){var t=e.result;a.setData({selBean:(0,n.handleBeadItems)(t[115]),useBean:(0,n.handleBeadItems)(t[116]),buyBean:(0,n.handleBeadItems)(t[117]),networkAwait:!1})}}))},tapSugerItem:(0,t.default)((function(e){var t=e.currentTarget.dataset.obj;getApp().ah_stat().Event.stat("evt","click",t.__click,t.__ext),a.default.sweetJumpToNext(t)}),300),onShareTimeline:function(){return{title:"买车选车用车， 来这里就够了！",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_qbgj_icon.jpg"}},onShareAppMessage:function(){return{title:"买车选车用车， 来这里就够了！",path:"/pages/bean/index"}}});
},{isPage:true,isComponent:true,currentFile:'pages/bean/index.js'});require("pages/bean/index.js");