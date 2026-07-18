$gwx61_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_71 || [];
function gz$gwx61_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'item'])
Z([[6],[[7],[3,'fieldInfo']],[3,'itemValueList']])
Z(z[1])
Z(z[0])
Z([3,'_p'])
Z([3,'#f44'])
Z([3,'radio-item'])
Z([[8],'change',[[8],'en',[1,'chooseGenderRadio']]])
Z([[7],[3,'item']])
Z([[7],[3,'fieldValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_71=true;
var x=['./packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_71_1()
var f9T=_n('a')
_rz(z,f9T,'bind:_init',0,e,s,gg)
var c0T=_v()
_(f9T,c0T)
var hAU=function(cCU,oBU,oDU,gg){
var aFU=_mz(z,'b',['bind:_init',4,'bind:change',1,'checkedColor',2,'class',3,'data-t',4,'name',5,'value',6],[],cCU,oBU,gg)
_(oDU,aFU)
return oDU
}
c0T.wxXCkey=4
_2z(z,2,hAU,e,s,gg,c0T,'item','index','item')
_(r,f9T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.wxml'] = [$gwx61_XC_71, './packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.wxml'] = $gwx61_XC_71( './packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.js";define("packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ADdg",Object.assign({},require("~/v.js").modules,{ADdg:function(e,t,a){a.r(t);var i={props:{fieldInfo:{type:Object,default:()=>({itemId:"",feItemCustomName:"",itemValueList:[]})},fieldValue:{type:String,value:""}},data:()=>({}),computed:{fieldLabel(){var{fieldInfo:e}=this,{hasChangedName:t,itemName:a,feItemCustomName:i}=e;return t?i:a}},methods:{chooseGenderRadio(e){var{fieldInfo:t}=this;this.$emit("change",{id:t.itemId,value:e})}},ud:!0},d=a("9ZMt");t.default=d.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.js'});require("packages/async-core/@y/dt/src/dc/regis-form/components/gender-field/index.js");