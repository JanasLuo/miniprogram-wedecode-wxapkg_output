$gwx61_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_124 || [];
function gz$gwx61_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_124=true;
var x=['./packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_124_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.wxml'] = [$gwx61_XC_124, './packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.wxml'] = $gwx61_XC_124( './packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.js";define("packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nFqT",Object.assign({},require("../../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{nFqT:function(e,t,r){r.r(t);var i=r("VOqM"),n=r("k9aU"),s=r("03az"),o=r("9ZMt"),a=r("CPuG"),c=o.default.getGlobal("logger"),d={props:{bannerId:String,liveNoticeInfo:Object,opt:Object,themeColors:{type:Object,default:()=>({})}},data:()=>({isReserved:!1}),computed:{wrapStyle(){var{page_margin:e}=this.opt;return"padding: 0 "+e+"px;"},itemStyle(){var{corner_type:e}=this.opt;return"border-radius: "+(e==i.a.round?"8rpx":"none")},description(){return this.liveNoticeInfo.nickname+"视频号直播"},startTime(){var e=this.liveNoticeInfo.startTime+"000",t=new Date(+e);return(t.getDate()===new Date().getDate()?"今天 "+Object(s.b)(t,"hh:mm:ss"):Object(s.b)(t,"M月dd日 hh:mm:ss"))+" 开播"},reserveIconStyle(){return"color: "+this.themeColors.general},reserveBtnStyle(){return this.isReserved?"":"color: "+this.themeColors.general+";border-color: "+this.themeColors.general+";"}},mounted(){a.a.queryLiveNotice({noticeId:Object(n.a)(this.liveNoticeInfo.noticeId)}).then(e=>{var{noticeStatus:t}=e;1==t&&(this.isReserved=!0)})},methods:{handleReserve(){o.default.$native.reserveChannelsLive&&o.default.$native.reserveChannelsLive({noticeId:this.liveNoticeInfo.noticeId,success:e=>{var{state:t}=e;c&&c.log({et:"click",ei:"click_contnet",en:"内容点击",params:{state:t,banner_id:this.props.bannerId,component:"wxvideo_live",type:"click_wxvideo_reserve",noticeInfo:JSON.stringify(e)}}),t==i.d.reserve&&a.a.subscribe({noticeId:Object(n.a)(this.liveNoticeInfo.noticeId)}).then(()=>{this.isReserved=!0}),t==i.d.cancel&&a.a.cancelSubscribe({noticeId:Object(n.a)(this.liveNoticeInfo.noticeId)}).then(()=>{this.isReserved=!1})}})}},ud:!0};t.default=o.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.js'});require("packages/async-core/@y/dt/src/dc/wxvideo-live/components/reserve-item/index.js");