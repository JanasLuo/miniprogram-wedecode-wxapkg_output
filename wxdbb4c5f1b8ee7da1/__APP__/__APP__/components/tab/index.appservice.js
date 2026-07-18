$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([3,'index'])
Z(z[0])
Z([3,'selectTab'])
Z([a,[3,'tab-head '],[[2,'?:'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[1,'tab-head-active special-active-class'],[1,'no-active-class']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([a,[3,'width:'],[[2,'/'],[1,100],[[6],[[7],[3,'tabs']],[3,'length']]],[3,'%']])
Z([[6],[[7],[3,'item']],[3,'number']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./components/tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
var cPL=_v()
_(r,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_v()
_(oTL,aVL)
if(_oz(z,2,cSL,oRL,gg)){aVL.wxVkey=1
var tWL=_mz(z,'view',['bind:tap',3,'class',1,'data-index',2,'data-item',3,'style',4],[],cSL,oRL,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,8,cSL,oRL,gg)){eXL.wxVkey=1
}
eXL.wxXCkey=1
_(aVL,tWL)
}
aVL.wxXCkey=1
return oTL
}
cPL.wxXCkey=2
_2z(z,0,hQL,e,s,gg,cPL,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/tab/index.wxml'] = [$gwx_XC_21, './components/tab/index.wxml'];else __wxAppCode__['components/tab/index.wxml'] = $gwx_XC_21( './components/tab/index.wxml' );
	;__wxRoute = "components/tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/tab/index.js";define("components/tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({externalClasses:["private-class","special-active-class","tilte-class","no-active-class","tab-class","tab-number-class"],properties:{tabs:{type:Array},activeIndex:{type:Number,value:0},num:{type:Number,value:0}},ready:function(){},detached:function(){},methods:{selectTab:function(e){var t=e.currentTarget.dataset,a=t.index,s=t.item;a!==this.data.activeIndex&&(this.setData({activeIndex:a}),this.triggerEvent("selectTabEvent",{index:a,item:s}))}}})}();
},{isPage:false,isComponent:true,currentFile:'components/tab/index.js'});require("components/tab/index.js");