$gwx14_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_109 || [];
function gz$gwx14_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'vip-bar-container'])
Z([[6],[[7],[3,'userReward']],[3,'rewardRuleDetail']])
Z(z[1])
Z([[7],[3,'isShowRule']])
Z([3,'hideRule'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_109=true;
var x=['./pages/showsubs/order/components/vip/vip-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_109_1()
var cZAB=_n('view')
_rz(z,cZAB,'class',0,e,s,gg)
var h1AB=_v()
_(cZAB,h1AB)
if(_oz(z,1,e,s,gg)){h1AB.wxVkey=1
}
var o2AB=_v()
_(cZAB,o2AB)
if(_oz(z,2,e,s,gg)){o2AB.wxVkey=1
var c3AB=_v()
_(o2AB,c3AB)
if(_oz(z,3,e,s,gg)){c3AB.wxVkey=1
var o4AB=_mz(z,'vip-rule',['bind:onClose',4,'ruleInfo',1],[],e,s,gg)
_(c3AB,o4AB)
}
c3AB.wxXCkey=1
c3AB.wxXCkey=3
}
h1AB.wxXCkey=1
o2AB.wxXCkey=1
o2AB.wxXCkey=3
_(r,cZAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/vip/vip-bar/index.wxml'] = [$gwx14_XC_109, './pages/showsubs/order/components/vip/vip-bar/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/vip/vip-bar/index.wxml'] = $gwx14_XC_109( './pages/showsubs/order/components/vip/vip-bar/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/vip/vip-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/vip/vip-bar/index.js";define("pages/showsubs/order/components/vip/vip-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{userReward:{type:Object,value:{},observer:function(e){this.formateTitle()}}},data:{isShowRule:!1,formateTitle:[],pageUnActived:!1},methods:{showRule:function(){this.setData({isShowRule:!0}),this.stats("b_movie_zbnodcli_mc")},hideRule:function(){this.setData({isShowRule:!1})},formateTitle:function(){var e=this.data.userReward.userRewardDetail.title.split(/{|}/g).map((function(e){return{type:isNaN(e)?"info":"num",info:e}}));this.setData({formateTitle:e})},gotoVipCenter:function(){this.stats("b_movie_ne2li3nr_mc");var e=this.data.userReward.userRewardDetail.url;getApp().goto("/pages/showsubs/webview/webview?url="+e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/vip/vip-bar/index.js'});require("pages/showsubs/order/components/vip/vip-bar/index.js");