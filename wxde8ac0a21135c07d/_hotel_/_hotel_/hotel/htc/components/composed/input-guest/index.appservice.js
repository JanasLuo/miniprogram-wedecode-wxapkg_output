$gwx35_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_79 || [];
function gz$gwx35_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'guset-list'])
Z([3,'focus'])
Z([3,'onClearLastName'])
Z([3,'onInputLastName'])
Z([3,'font-size:28rpx;width:100%;padding-left:0;'])
Z([3,'例:Li'])
Z([3,'placeholder-class'])
Z([[7],[3,'lastName']])
Z(z[1])
Z([3,'onClearFirstName'])
Z([3,'onInputFirstName'])
Z(z[4])
Z([3,'例:Meimei'])
Z(z[6])
Z([[7],[3,'firstName']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_79=true;
var x=['./hotel/htc/components/composed/input-guest/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_79_1()
var c52=_n('view')
_rz(z,c52,'class',0,e,s,gg)
var o62=_mz(z,'ht-input',['allowClear',1,'bind:CLEAR_TAP',1,'bind:INPUT_BIND_INPUT',2,'customStyle',3,'placeholder',4,'placeholderClass',5,'value',6],[],e,s,gg)
_(c52,o62)
var l72=_mz(z,'ht-input',['allowClear',8,'bind:CLEAR_TAP',1,'bind:INPUT_BIND_INPUT',2,'customStyle',3,'placeholder',4,'placeholderClass',5,'value',6],[],e,s,gg)
_(c52,l72)
_(r,c52)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/htc/components/composed/input-guest/index.wxml'] = [$gwx35_XC_79, './hotel/htc/components/composed/input-guest/index.wxml'];else __wxAppCode__['hotel/htc/components/composed/input-guest/index.wxml'] = $gwx35_XC_79( './hotel/htc/components/composed/input-guest/index.wxml' );
	;__wxRoute = "hotel/htc/components/composed/input-guest/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/htc/components/composed/input-guest/index.js";define("hotel/htc/components/composed/input-guest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t}).apply(this,arguments)}var e="BIND_INPUT";Component({properties:{firstName:{type:String,value:""},lastName:{type:String,value:""},index:Number,childIndex:Number},methods:{onInputLastName:function(i){this.triggerEvent(e,t({},i.detail,{key:"lastName",index:this.data.index,childIndex:this.data.childIndex}))},onInputFirstName:function(i){this.triggerEvent(e,t({},i.detail,{key:"firstName",index:this.data.index,childIndex:this.data.childIndex}))},onClearFirstName:function(){this.triggerEvent(e,{value:"",key:"firstName",index:this.data.index,childIndex:this.data.childIndex})},onClearLastName:function(){this.triggerEvent(e,{value:"",key:"lastName",index:this.data.index,childIndex:this.data.childIndex})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/htc/components/composed/input-guest/index.js'});require("hotel/htc/components/composed/input-guest/index.js");