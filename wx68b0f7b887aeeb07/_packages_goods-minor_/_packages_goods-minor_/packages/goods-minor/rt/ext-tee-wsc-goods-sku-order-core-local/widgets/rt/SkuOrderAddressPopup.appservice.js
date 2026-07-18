$gwx64_XC_113=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_113 || [];
function gz$gwx64_XC_113_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_113_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_113_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_113_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'c71806'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'isShowAddressDeliveryPopup']])
Z([3,'c80d9e'])
Z([[7],[3,'showAddressTab']])
Z([[7],[3,'active']])
Z(z[0])
Z([3,'_p'])
Z([3,'var(--main-bg, #ee0a24)'])
Z([3,'c2fd40'])
Z([[8],'change',[[8],'en',[1,'onTabChange']]])
Z([3,'address-delivery-popup__tabs'])
Z([3,'item'])
Z([[7],[3,'tabList']])
Z([3,'id'])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[7],[3,'isShowSelfFetch']])
Z([[2,'&&'],[[7],[3,'isShowExpress']],[[7],[3,'isShowExpressWayList']]])
Z([[2,'&&'],[[7],[3,'isShowExpress']],[[2,'!'],[[7],[3,'isShowExpressWayList']]]])
Z(z[0])
Z(z[9])
Z([3,'c9a6c0'])
Z([[8],'tap',[[8],'en',[1,'onPopupClose']]])
Z([3,'cross'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isOnlySuportSelfFetch']]],[[2,'==='],[[7],[3,'active']],[1,0]]])
Z([3,'c23e8c'])
Z([[7],[3,'isShowExpressWayList']])
Z([3,'index'])
Z(z[14])
Z([[7],[3,'expressPostageItems']])
Z(z[32])
Z(z[0])
Z([1,false])
Z([3,'c53d46'])
Z(z[0])
Z(z[9])
Z([3,'var(--main-bg, #323233)'])
Z([3,'c92876'])
Z([[8],'change',[[8],'en',[1,'onExpressWayChange']]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'available']]])
Z([3,'16px'])
Z([3,'c943c5'])
Z([[6],[[7],[3,'item']],[3,'expressType']])
Z([[7],[3,'currentExpressWay']])
Z([[6],[[7],[3,'item']],[3,'postageWarnDesc']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-42']])
Z(z[0])
Z(z[9])
Z([[8],'close',[[8],'en',[1,'onPopupClose']]])
Z([[7],[3,'rmId']])
Z([[2,'||'],[[2,'==='],[[7],[3,'active']],[1,1]],[[7],[3,'isOnlySuportSelfFetch']]])
Z([3,'fdb2c'])
Z(z[0])
Z([[7],[3,'prepareIsReady']])
Z(z[50])
Z(z[0])
Z([[7],[3,'selfFetchInitData']])
Z(z[3])
Z([3,'b7-71'])
Z(z[0])
Z([3,'请补充商品规格及相关信息后查看'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_113_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_113_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_113=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_113=true;
var x=['./packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_113_1()
var eJZ=_mz(z,'c',['bind:_init',0,'customClass',1,'position',1,'safeAreaInsetBottom',2,'show',3],[],e,s,gg)
var xMZ=_n('view')
_rz(z,xMZ,'class',5,e,s,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,6,e,s,gg)){oNZ.wxVkey=1
var fOZ=_mz(z,'i',['active',7,'bind:_init',1,'bind:change',2,'color',3,'customClass',4,'data-t',5,'pid',6],[],e,s,gg)
var cPZ=_v()
_(fOZ,cPZ)
var hQZ=function(cSZ,oRZ,oTZ,gg){
var aVZ=_mz(z,'h',['bind:_init',17,'name',1,'pid',2,'title',3],[],cSZ,oRZ,gg)
_(oTZ,aVZ)
return oTZ
}
cPZ.wxXCkey=4
_2z(z,15,hQZ,e,s,gg,cPZ,'item','index','id')
_(oNZ,fOZ)
}
else if(_oz(z,21,e,s,gg)){oNZ.wxVkey=2
}
else if(_oz(z,22,e,s,gg)){oNZ.wxVkey=3
}
else if(_oz(z,23,e,s,gg)){oNZ.wxVkey=4
}
var tWZ=_mz(z,'d',['bind:_init',24,'bind:tap',1,'customClass',2,'data-t',3,'name',4],[],e,s,gg)
_(xMZ,tWZ)
oNZ.wxXCkey=1
oNZ.wxXCkey=3
_(eJZ,xMZ)
var bKZ=_v()
_(eJZ,bKZ)
if(_oz(z,29,e,s,gg)){bKZ.wxVkey=1
var eXZ=_n('view')
_rz(z,eXZ,'class',30,e,s,gg)
var bYZ=_v()
_(eXZ,bYZ)
if(_oz(z,31,e,s,gg)){bYZ.wxVkey=1
var x1Z=_v()
_(bYZ,x1Z)
var o2Z=function(c4Z,f3Z,h5Z,gg){
var c7Z=_mz(z,'f',['bind:_init',36,'border',1,'customClass',2],[],c4Z,f3Z,gg)
var o8Z=_mz(z,'e',['bind:_init',39,'bind:change',1,'checkedColor',2,'customClass',3,'data-t',4,'disabled',5,'iconSize',6,'labelClass',7,'name',8,'value',9],[],c4Z,f3Z,gg)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,49,c4Z,f3Z,gg)){l9Z.wxVkey=1
}
l9Z.wxXCkey=1
_(c7Z,o8Z)
_(h5Z,c7Z)
return h5Z
}
x1Z.wxXCkey=4
_2z(z,34,o2Z,e,s,gg,x1Z,'item','index','index')
}
var oZZ=_v()
_(eXZ,oZZ)
if(_oz(z,50,e,s,gg)){oZZ.wxVkey=1
var a0Z=_mz(z,'a',['bind:_init',51,'bind:close',1,'data-t',2,'rmId',3],[],e,s,gg)
_(oZZ,a0Z)
}
bYZ.wxXCkey=1
bYZ.wxXCkey=3
oZZ.wxXCkey=1
oZZ.wxXCkey=3
_(bKZ,eXZ)
}
var oLZ=_v()
_(eJZ,oLZ)
if(_oz(z,55,e,s,gg)){oLZ.wxVkey=1
var tA1=_n('view')
_rz(z,tA1,'class',56,e,s,gg)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,58,e,s,gg)){eB1.wxVkey=1
var bC1=_v()
_(eB1,bC1)
if(_oz(z,59,e,s,gg)){bC1.wxVkey=1
var oD1=_mz(z,'b',['bind:_init',60,'initData',1,'isHideInStock',2,'rmId',3],[],e,s,gg)
_(bC1,oD1)
}
bC1.wxXCkey=1
bC1.wxXCkey=3
}
else{eB1.wxVkey=2
var xE1=_mz(z,'g',['bind:_init',64,'description',1],[],e,s,gg)
_(eB1,xE1)
}
eB1.wxXCkey=1
eB1.wxXCkey=3
eB1.wxXCkey=3
_(oLZ,tA1)
}
bKZ.wxXCkey=1
bKZ.wxXCkey=3
oLZ.wxXCkey=1
oLZ.wxXCkey=3
_(r,eJZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_113";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_113();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.wxml'] = [$gwx64_XC_113, './packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.wxml'] = $gwx64_XC_113( './packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.wxml' );
	;__wxRoute = "packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.js";define("packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8HB0",Object.assign({},require("~/v.js").modules,{"8HB0":function(s,e,t){t.r(e);var i=t("Fcif"),h=t("YeA1"),r=t("VmHG"),o={data(){return Object(i.a)({active:0,themeColors:{},selfFetchInitData:{},kdtId:"",goods:{},display:{},order:{},contact:{},selfFetch:{},distribution:{},showAddressTab:!1,isShowExpress:!1,isShowSelfFetch:!1,isShowExpressWayList:!1},Object(r.d)(this,["isShowAddressDeliveryPopup","bookKey","expressWaySelected","expressPostageItems","currentExpressWay","isOnlySuportSelfFetch","isFirstOpen","prepareIsReady"]))},computed:{tabList:()=>[{id:0,value:"express",text:"商家配送"},{id:1,value:"self-fetch",text:"到店自提"}],postageMessage(){var{postage:s=""}=this.expressWaySelected||{};return s}},watch:{expressPostageItems(s){(this.isShowExpress||this.showAddressTab)&&(this.isShowExpressWayList=2===(s||[]).length)},isShowAddressDeliveryPopup(s){if(s&&this.showAddressTab){var{active:e}=this;this.active=1^e,setTimeout(()=>{this.active=e},16)}}},created(){Object(r.b)(this,["handleChangeAddressListPopupShow","handleExpressWayChange","handleChangeExpressTab"]),Object(h.b)(this,["themeColors","goods","kdtId","contact","order"]),Object(h.c)(this,["display","selfFetch","address"],{callback:s=>{var e,{display:t,selfFetch:i,address:h}=s,{activeTab:r}=h||{},{showExpressTab:o}=t||{},{isAllow:a}=i||{};this.active=r||0,this.prepareIsReady&&(this.isShowExpress=o&&!a,this.isShowSelfFetch=!o&&a,this.showAddressTab=o&&a),this.selfFetchInitData={selfFetch:i,shop:{kdtId:this.kdtId},goods:this.goods,crossStoreFetch:this.display.openCrossStoreSelfFetchSwitch,bookKey:this.bookKey,buyerMsg:(null==(e=this.order)?void 0:e.buyerMsg)||"",contact:this.contact,route:{},query:{}}}}),Object(h.b)(this,{distribution(s){if(!this.prepareIsReady){var{supportExpress:e,supportLocalDelivery:t,supportSelfFetch:i}=s||{};this.showAddressTab=i&&(e||t),this.isShowExpress=(e||t)&&!i,this.isShowSelfFetch=!e&&i}}})},methods:{onPopupClose(){this.handleChangeAddressListPopupShow(!1)},onTabChange(s){var e=s.name;this.active=e},onExpressWayChange(s){this.ctx.process.invoke("selectExpressType",s),this.handleChangeExpressTab(0),this.onPopupClose()}}},a=t("9ZMt");e.default=a.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.js'});require("packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/widgets/rt/SkuOrderAddressPopup.js");