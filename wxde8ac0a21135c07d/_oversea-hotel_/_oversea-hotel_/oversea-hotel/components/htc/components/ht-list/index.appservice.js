$gwx52_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_25 || [];
function gz$gwx52_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataSource']])
Z([3,'id'])
Z([3,'onItemTap'])
Z([[7],[3,'divider']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'selectedData']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'subtitle']])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'origin']],[[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'proportion']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_25=true;
var x=['./oversea-hotel/components/htc/components/ht-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_25_1()
var o6E=_v()
_(r,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_mz(z,'ht-list-item',['bind:TAP',2,'divider',1,'originData',2,'selected',3,'subtitle',4,'title',5],[],l9E,o8E,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,8,l9E,o8E,gg)){bCF.wxVkey=1
}
bCF.wxXCkey=1
_(a0E,eBF)
return a0E
}
o6E.wxXCkey=4
_2z(z,0,c7E,e,s,gg,o6E,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/ht-list/index.wxml'] = [$gwx52_XC_25, './oversea-hotel/components/htc/components/ht-list/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/ht-list/index.wxml'] = $gwx52_XC_25( './oversea-hotel/components/htc/components/ht-list/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/ht-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/ht-list/index.js";define("oversea-hotel/components/htc/components/ht-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="ITEM_TAP";Component({properties:{dataSource:Array,selectedIDs:{type:Array,value:[],observer:function(){this._resolveSelectedData()}},divider:{type:Boolean,value:!0}},data:{selectedData:[]},methods:{onItemTap:function(t){var a=t.detail;this.triggerEvent(e,a)},_resolveSelectedData:function(){var e=this.data,t=e.dataSource,a=e.selectedIDs,r=t.map((function(e){return-1!==a.indexOf(e.id)}));this.setData({selectedData:r})}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/ht-list/index.js'});require("oversea-hotel/components/htc/components/ht-list/index.js");