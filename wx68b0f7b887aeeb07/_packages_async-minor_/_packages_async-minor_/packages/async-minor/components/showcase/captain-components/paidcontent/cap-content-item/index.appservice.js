$gwx57_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_65 || [];
function gz$gwx57_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-content-item'])
Z([[6],[[7],[3,'computed']],[3,'icon']])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'content']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'contentUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_65=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_65_1()
var cLP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'icon',3,'statusList',4,'subtitle',5,'thumbnail',6,'title',7,'url',8],[],e,s,gg)
_(r,cLP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = [$gwx57_XC_65, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = $gwx57_XC_65( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tvNx",Object.assign({},require("../../../../../c.js").modules,{tvNx:function(t,e,i){i.r(e);var a=i("lDC5"),u=0,s=1,n=2,o=3,r=4,c=5,p=6,d=7,l=8;Component({properties:{content:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,inColumn:!1,columnOnly:!1,typeSuffix:"",computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===u,getBuyStatus(t,e){var{showPriceInfo:i}=this.data,{price:a,isBought:m=!1,isFree:f=!1,isVipDiscount:h=!1,isFreeForVip:S=!1,isGroupOn:x=!1}=t;return i?m?u:f?s:e?o:S?r:0===a?d:x?p:h?c:n:l},getTypeSuffix:t=>["","读","听","看","看"][+t],getCountSuffix:t=>["","学习","学习","观看","观看"][+t],initState(){var{content:t={}}=this.data,e=!!t.columnAlias,i=2===t.sellerType,a=this.getBuyStatus(t,i);this.setData({columnOnly:i,inColumn:e,buyStatus:a,isPaid:this.getPaidStatus(a),typeSuffix:this.getTypeSuffix(t.mediaType),countSuffix:this.getCountSuffix(t.mediaType)}),this.parseComputed()},goToContent(t){var{alias:e}=t.currentTarget.dataset;e&&wx.navigateTo({url:"/packages/paidcontent/content/index?alias="+e})},parseComputed(){var{content:t,inColumn:e,isPaid:i,typeSuffix:u,countSuffix:s,buyStatus:n}=this.data;this.setData({"computed.subtitle":a.a.subtitle(t,e),"computed.thumbnailUrl":a.a.thumbnailUrl(t),"computed.icon":a.a.icon(t),"computed.statusList":a.a.statusList(t,i,s),"computed.priceText":a.a.priceText(t,n,u),"computed.priceTagText":a.a.priceTagText(t,n),"computed.contentUrl":a.a.contentUrl(t)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js");