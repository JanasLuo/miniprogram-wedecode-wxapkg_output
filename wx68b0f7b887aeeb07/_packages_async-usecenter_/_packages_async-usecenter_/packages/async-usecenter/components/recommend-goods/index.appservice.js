$gwx60_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_3 || [];
function gz$gwx60_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpen']])
Z([3,'onAfterload'])
Z([[7],[3,'bizName']])
Z([3,'更多精选商品'])
Z([1,20])
Z([3,'recommend'])
Z([[7],[3,'loadMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_3=true;
var x=['./packages/async-usecenter/components/recommend-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_3_1()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'a',['bind:afterload',1,'bizName',1,'customRecommendName',2,'goodsNumber',3,'id',4,'loadMore',5],[],e,s,gg)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = [$gwx60_XC_3, './packages/async-usecenter/components/recommend-goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = $gwx60_XC_3( './packages/async-usecenter/components/recommend-goods/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/recommend-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/recommend-goods/index.js";define("packages/async-usecenter/components/recommend-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aOWM",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aOWM:function(e,t,i){i.r(t);var r=i("jA1y"),s=i("u8kV"),a=i("GrZP");Object(s.c)({behaviors:[a.a],properties:{bizName:{type:String},loadMore:{type:Boolean}},data:{isOpen:!1},ready(){var e=this,{bizName:t}=this.data,i="/wsctrade/recommend-config.json";"cs~mg"===t?i="/wscump/recommend-config.json":"uc~mg"===t&&(i="/wscuser/scrm/api/benefitcard/recommend-config.json"),Object(r.c)({method:"POST",path:i,data:{bizName:t}}).then(function(t){void 0===t&&(t={});var{isOpen:i=!1}=t;e.setYZData({isOpen:i})}).catch(()=>{})},methods:{onAfterload(e){var{detail:t}=e;this.isFetching=!1,this.triggerEvent("afterload",t.recommendList)},refresh(){if(!this.isFetching){var e=this.selectComponent("#recommend");e&&e.fetchList&&e.fetchList(),this.isFetching=!0}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/recommend-goods/index.js'});require("packages/async-usecenter/components/recommend-goods/index.js");