$gwx14_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_65 || [];
function gz$gwx14_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
Z([[7],[3,'isSkeleton']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_65=true;
var x=['./lancer-async/components/separate-city-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_65_1()
var f9T=_v()
_(r,f9T)
var c0T=function(oBU,hAU,cCU,gg){
var lEU=_n('base-component')
_rz(z,lEU,'tree',2,oBU,hAU,gg)
_(cCU,lEU)
return cCU
}
f9T.wxXCkey=4
_2z(z,0,c0T,e,s,gg,f9T,'item','index','index')
var o8T=_v()
_(r,o8T)
if(_oz(z,3,e,s,gg)){o8T.wxVkey=1
}
o8T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/separate-city-container/index.wxml'] = [$gwx14_XC_65, './lancer-async/components/separate-city-container/index.wxml'];else __wxAppCode__['lancer-async/components/separate-city-container/index.wxml'] = $gwx14_XC_65( './lancer-async/components/separate-city-container/index.wxml' );
	;__wxRoute = "lancer-async/components/separate-city-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/separate-city-container/index.js";define("lancer-async/components/separate-city-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/utils.js");Component({properties:{previewId:{type:Number,value:0},selected:{type:Boolean,value:!1},useLoading:{type:Boolean,value:!1},useReal:{type:Boolean,value:!1},tree:Array,lancer:Object},data:{elements:[],noneMatch:!1,isSkeleton:!0},attached:function(){this.init()},detached:function(){},ready:function(){},methods:{init:function(){var n=this;return r(e().mark((function r(){var a,i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.tree,i=(a||[]).map((function(e){var r=e||{},n=r.slots,a=r.props,i=(n&&n[0]||{}).children,s=void 0===i?[]:i;return t(t({},a),{},{children:s})})),e.next=4,n.getCurrentCityId();case 4:s=e.sent,i=i.filter((function(e){return n.isMatch(e.cities,s+"")})),n.setData({elements:i,isSkeleton:!1});case 7:case"end":return e.stop()}}),r)})))()},getCurrentCityId:function(){var t=this;return r(e().mark((function r(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data.useReal,i=0,!a){e.next=14;break}return e.next=5,(0,n.getLocalCity)();case 5:if(e.t1=e.sent,e.t1){e.next=8;break}e.t1={};case 8:if(e.t0=e.t1.id,e.t0){e.next=11;break}e.t0=-1;case 11:i=e.t0,e.next=23;break;case 14:return e.next=16,(0,n.getCityId)();case 16:if(e.t3=e.sent,e.t3){e.next=19;break}e.t3={};case 19:if(e.t2=e.t3.ci,e.t2){e.next=22;break}e.t2=-1;case 22:i=e.t2;case 23:return e.abrupt("return",i);case 24:case"end":return e.stop()}}),r)})))()},isMatch:function(e,t){if(!e||!t)return!1;try{e=e.replace(/ /g,"").replace(/，/g,",").split(",")}catch(t){e=[]}return e.includes(t)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/separate-city-container/index.js'});require("lancer-async/components/separate-city-container/index.js");