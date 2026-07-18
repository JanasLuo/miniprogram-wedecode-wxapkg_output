$gwx57_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_64 || [];
function gz$gwx57_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-column-item'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'column']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'columnUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_64=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_64_1()
var oJP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'statusList',3,'subtitle',4,'thumbnail',5,'title',6,'url',7],[],e,s,gg)
_(r,oJP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = [$gwx57_XC_64, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = $gwx57_XC_64( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("92OU",Object.assign({},require("../../../../../c.js").modules,require("~/c.js").modules,{"92OU":function(t,e,a){a.r(e);var s=a("oePL"),i=0,u=1,r=2,o=3,c=4,p=5,d=6;Component({properties:{themeClass:String,column:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===i,getBuyStatus(t){var{showPriceInfo:e}=this.data,{price:a,isBought:s=!1,isFree:m=!1,isVipDiscount:n=!1,isFreeForVip:l=!1,isGroupOn:h=!1}=t;return e?s?i:m?u:l?o:0===a?u:h?p:n?c:r:d},initState(){var{column:t={}}=this.data,e=this.getBuyStatus(t);this.setData({buyStatus:e,isPaid:this.getPaidStatus(e)}),this.parseComputed()},parseComputed(){var{column:t,isPaid:e,buyStatus:a}=this.data;this.setData({"computed.subtitle":s.a.subtitle(t,e),"computed.thumbnailUrl":s.a.thumbnailUrl(t),"computed.statusList":s.a.statusList(t,e),"computed.priceText":s.a.priceText(t,a),"computed.priceTagText":s.a.priceTagText(t,a),"computed.columnUrl":s.a.columnUrl(t)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js");