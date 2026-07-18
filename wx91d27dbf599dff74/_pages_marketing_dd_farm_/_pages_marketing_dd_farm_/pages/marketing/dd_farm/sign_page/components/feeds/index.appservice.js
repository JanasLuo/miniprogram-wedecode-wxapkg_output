$gwx66_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_7 || [];
function gz$gwx66_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feeds'])
Z([a,[3,'opacity: '],[[7],[3,'opacity']],[3,';']])
Z([3,'item'])
Z([[7],[3,'leftFeeds']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[2])
Z([[7],[3,'rightFeeds']])
Z(z[4])
Z([[7],[3,'index']])
Z(z[5])
Z([[7],[3,'showTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_7=true;
var x=['./pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_7_1()
var oV=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_n('feed-item')
_rz(z,b3,'item',5,aZ,lY,gg)
_(t1,b3)
return t1
}
cW.wxXCkey=4
_2z(z,3,oX,e,s,gg,cW,'item','index','index')
var o4=_v()
_(oV,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'feed-item',['index',9,'item',1],[],f7,o6,gg)
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,7,x5,e,s,gg,o4,'item','index','index')
_(r,oV)
var hU=_v()
_(r,hU)
if(_oz(z,11,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = [$gwx66_XC_7, './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = $gwx66_XC_7( './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/feeds/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/feeds/index.js";define("pages/marketing/dd_farm/sign_page/components/feeds/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{feedsData:{type:Array,value:[],observer:function(t){this.distributeFeeds(t)}}},data:{leftFeeds:[],rightFeeds:[],opacity:0,showTips:!1},methods:{distributeFeeds:function(t){var e=this,i=[],s=[];t.forEach(function(t,e){e%2==0?(t.idx=e,i.push(t)):s.push(t)}),this.setData({leftFeeds:i,rightFeeds:s,showTips:0!==i.length&&0!==s.length},function(){e.fadeIn()})},fadeIn:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease"});t.opacity(1).step(),this.setData({opacity:t.export()})},gotoItem:function(t){this.$emit("gotoItem",t)}},lifetimes:{attached:function(){this.setData({opacity:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/feeds/index.js'});require("pages/marketing/dd_farm/sign_page/components/feeds/index.js");