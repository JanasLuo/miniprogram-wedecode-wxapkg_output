$gwx61_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_75 || [];
function gz$gwx61_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'multi-select-field'])
Z([3,'_p'])
Z([3,'field-input'])
Z([[8],'tap',[[8],'en',[1,'toggleSelector']]])
Z([3,'_tic'])
Z([3,'input-se-icon'])
Z([3,'arrow'])
Z(z[4])
Z(z[1])
Z([3,'select-popup'])
Z([[7],[3,'popupStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'handleCancel']]])
Z([3,'bottom'])
Z([[7],[3,'showSelector']])
Z([3,'10000'])
Z(z[4])
Z(z[1])
Z([3,'options-header-icon'])
Z([[8],'tap',[[8],'en',[1,'handleCancel']]])
Z([3,'cross'])
Z([[6],[[7],[3,'options']],[3,'length']])
Z([3,'index'])
Z([3,'opt'])
Z([[7],[3,'options']])
Z(z[21])
Z(z[4])
Z(z[1])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'van-checkbox'])
Z([[8],'change',[[9],[[8],'en',[1,'handleValueChange']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z([[7],[3,'checkBoxIconSize']])
Z([[7],[3,'opt']])
Z([[6],[[7],[3,'currentSelect']],[[7],[3,'index']]])
Z(z[4])
Z(z[1])
Z([3,'van-button'])
Z([3,'width: 100%'])
Z([[8],'tap',[[8],'en',[1,'handleConfirm']]])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_75=true;
var x=['./packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_75_1()
var c5U=_n('view')
_rz(z,c5U,'class',0,e,s,gg)
var o6U=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var l7U=_mz(z,'b',['bind:_init',4,'class',1,'name',2],[],e,s,gg)
_(o6U,l7U)
_(c5U,o6U)
var a8U=_mz(z,'a',['bind:_init',7,'bind:click-overlay',1,'class',2,'customStyle',3,'data-t',4,'position',5,'show',6,'zIndex',7],[],e,s,gg)
var e0U=_mz(z,'b',['bind:_init',15,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(a8U,e0U)
var t9U=_v()
_(a8U,t9U)
if(_oz(z,20,e,s,gg)){t9U.wxVkey=1
var bAV=_v()
_(t9U,bAV)
var oBV=function(oDV,xCV,fEV,gg){
var hGV=_mz(z,'c',['bind:_init',25,'bind:change',1,'checkedColor',2,'customClass',3,'data-t',4,'iconSize',5,'name',6,'value',7],[],oDV,xCV,gg)
_(fEV,hGV)
return fEV
}
bAV.wxXCkey=4
_2z(z,23,oBV,e,s,gg,bAV,'opt','index','index')
}
else{t9U.wxVkey=2
}
var oHV=_mz(z,'d',['bind:_init',33,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4,'type',5],[],e,s,gg)
_(a8U,oHV)
t9U.wxXCkey=1
t9U.wxXCkey=3
_(c5U,a8U)
_(r,c5U)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.wxml'] = [$gwx61_XC_75, './packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.wxml'] = $gwx61_XC_75( './packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.js";define("packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Nm2g",Object.assign({},require("~/v.js").modules,{Nm2g:function(e,t,l){l.r(t);var a=l("Fcif"),r=l("9ZMt"),i=l("MLLI"),s={props:{fieldInfo:{type:Object,default:()=>({itemId:"",feItemCustomName:"",feRequired:!0,placeholder:"请选择"})},fieldValue:{type:Array,value:[]},options:{type:Array,value:()=>[]},themeColors:{type:Object,default:()=>({})}},data:()=>({showSelector:!1,currentSelect:{}}),computed:{popupStyle:()=>"border-radius: "+r.default.style.useTpx(12)+"px "+r.default.style.useTpx(12)+"px 0 0;",checkBoxIconSize:()=>r.default.style.useTpx(18),optionsStyle(){var{windowHeight:e}=Object(i.b)();return"min-height: "+r.default.style.useTpx(.5*e-94)+";\n        max-height: "+r.default.style.useTpx(.8*e-94)},fieldLabel(){var{fieldInfo:e}=this,{hasChangedName:t,itemName:l,feItemCustomName:a}=e;return t?a:l}},created(){this.init()},methods:{init(){var{fieldValue:e=[],currentSelect:t}=this;e.map((e,l)=>{t[l]=!0})},toggleSelector(){this.showSelector=!0},handleCancel(){this.showSelector=!1},handleValueChange(e){var{currentSelect:t}=this;t[e]=!t[e],this.currentSelect=Object(a.a)({},t)},handleConfirm(){var{currentSelect:e,fieldInfo:t,options:l}=this,a=Object.keys(e).filter(t=>e[t]).map(e=>l[e]);this.handleCancel(),this.$emit("change",{id:t.itemId,value:a})}},ud:!0};t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.js'});require("packages/async-core/@y/dt/src/dc/regis-form/components/multi-select-field/index.js");