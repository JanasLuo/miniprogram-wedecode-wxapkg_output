$gwx58_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_94 || [];
function gz$gwx58_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasLiving']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_94=true;
var x=['./packages/async-main/components/live-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_94_1()
var oXT=_v()
_(r,oXT)
if(_oz(z,0,e,s,gg)){oXT.wxVkey=1
}
oXT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/live-pop/index.wxml'] = [$gwx58_XC_94, './packages/async-main/components/live-pop/index.wxml'];else __wxAppCode__['packages/async-main/components/live-pop/index.wxml'] = $gwx58_XC_94( './packages/async-main/components/live-pop/index.wxml' );
	;__wxRoute = "packages/async-main/components/live-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/live-pop/index.js";define("packages/async-main/components/live-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("W9Rz",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{W9Rz:function(e,t,a){a.r(t);var o=a("rqVN"),i=a("Bx6h"),s=a("lOyf"),g=a("EtsA"),r=getApp(),p=Object(s.a)();Object(o.b)({name:"livePop",data:{pageType:0,liveRoomId:0,logo:"",hasLiving:!1,top:80},lifetimes:{attached(){var e,t=(e=getCurrentPages())[e.length-1];this.pageType=this.getPageType(t.route),this.pageType&&g.a({scene:this.pageType}).then(e=>{e.roomId&&this.setYZData({hasLiving:!0,liveRoomId:e.roomId,logo:e.headImageInfo}),e.headImageInfo||r.getShopInfo().then(e=>{this.setYZData({logo:e.logo})})})}},ready(){this.setYZData({top:this.getBasePosition()})},methods:{onTap(){r.logger&&r.logger.log({et:"click",ei:"click_live_pop",en:"直播挂件",pt:1===this.pageType?"f":"g"}),wx.navigateTo({url:"/packages/weapp-live/room/index?id="+this.data.liveRoomId})},getBasePosition:()=>p?128:104,getPageType(e){var t=0;return Object.keys(i.a).some(a=>i.a[a].some(o=>!!o.test(e)&&(t=a,!0))),Number(t)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/live-pop/index.js'});require("packages/async-main/components/live-pop/index.js");