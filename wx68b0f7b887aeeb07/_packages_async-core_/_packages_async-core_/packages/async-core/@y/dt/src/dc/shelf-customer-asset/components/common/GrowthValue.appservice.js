$gwx61_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_96 || [];
function gz$gwx61_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'themeColor']])
Z([3,'growth-progress'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'haveValue']]],[1,0],[[7],[3,'growthPercentage']]])
Z([1,false])
Z([[7],[3,'strokeWidth']])
Z([[2,'+'],[[2,'+'],[1,'width: 100%; max-width: '],[[7],[3,'progressMaxWidth']]],[1,';']])
Z([3,'#F2F3F5'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_96=true;
var x=['./packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_96_1()
var t13=_mz(z,'a',['bind:_init',0,'color',1,'customClass',1,'percentage',2,'showPivot',3,'strokeWidth',4,'style',5,'trackColor',6],[],e,s,gg)
_(r,t13)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.wxml'] = [$gwx61_XC_96, './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.wxml'] = $gwx61_XC_96( './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.js";define("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/rJi",Object.assign({},require("~/v.js").modules,{"/rJi":function(e,r,t){t.r(r);var o={props:{strokeWidth:{type:String,default:"6"},fontSize:{type:Number,default:12},themeColor:String,haveValue:Boolean,growthValue:Number,nextGrowthValue:Number,progressMaxWidth:{type:String,default:"172px"},styleDirection:String,freeConsumeNextText:String,freeConsumeNextProgress:Number,level:Number,showGap:Boolean},data:()=>({}),computed:{growthNextText(){var{gapGrowthValue:e,level:r}=this;return e>0?"再获得 "+e+" 成长值"+(e>0&&r?"成为 VIP"+(r+1):"升级"):"已是最高等级"},gapGrowthValue(){var{growthValue:e,nextGrowthValue:r}=this;return r-e},growthPercentage(){var{growthValue:e,nextGrowthValue:r,freeConsumeNextProgress:t}=this;return t>0?t:100*e/(r||e)}},ud:!0},u=t("9ZMt");r.default=u.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.js'});require("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/GrowthValue.js");