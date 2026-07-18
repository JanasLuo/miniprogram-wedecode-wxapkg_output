$gwx78_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_6 || [];
function gz$gwx78_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter-tab'])
Z([[7],[3,'activeFilter']])
Z([3,'clickFilterTab'])
Z([3,'mvFilterTab'])
Z([[7],[3,'filterTabList']])
Z([[6],[[7],[3,'externalList']],[3,'length']])
Z(z[1])
Z([[7],[3,'areasList']])
Z([3,'clickMask'])
Z([3,'selectItem'])
Z([[7],[3,'catesList']])
Z([[7],[3,'sortsList']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_6=true;
var x=['./ticket/components/business-relevant-components/filter-tab/filter-tab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_6_1()
var oHC=_n('view')
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var tKC=_mz(z,'select-tab',['activeFilter',1,'bind:clickFilterTab',1,'bind:mvFilterTab',2,'list',3],[],e,s,gg)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,5,e,s,gg)){aJC.wxVkey=1
}
aJC.wxXCkey=1
_(oHC,lIC)
var eLC=_mz(z,'filter-modal',['activeFilter',6,'areasList',1,'bind:clickMask',2,'bind:selectItem',3,'catesList',4,'sortsList',5],[],e,s,gg)
_(oHC,eLC)
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/business-relevant-components/filter-tab/filter-tab.wxml'] = [$gwx78_XC_6, './ticket/components/business-relevant-components/filter-tab/filter-tab.wxml'];else __wxAppCode__['ticket/components/business-relevant-components/filter-tab/filter-tab.wxml'] = $gwx78_XC_6( './ticket/components/business-relevant-components/filter-tab/filter-tab.wxml' );
	;__wxRoute = "ticket/components/business-relevant-components/filter-tab/filter-tab";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/business-relevant-components/filter-tab/filter-tab.js";define("ticket/components/business-relevant-components/filter-tab/filter-tab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("./fetch-data"),a=require("../../../common/utils/handle-selections"),s=require("../../../common/utils/compare");function i(){return(i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(t[s]=a[s])}return t}).apply(this,arguments)}var r=((t=require("../../../controller/index"))&&t.__esModule?t:{default:t}).default.getInstance(),l=(0,s.compareVersion)(r.get("SDKVersion"),"2.4.3")>-1;Component({properties:{cateId:{type:Number,value:-1,observer:function(t){this.data.cateId=t,this.initTabFilter()}},isCustomNavBar:{type:Boolean,value:!1,observer:function(t){var e=this.data.navBarHeight,a=t?"top:"+e+"px;":"";this.setData({newStyle:a})}}},data:{filterTabList:[],activeFilter:"",catesList:[],areasList:[],sortsList:[{name:"智能排序",id:"smart",isSelected:!0,isFirst:!0},{name:"离我最近",id:"distance"},{name:"评价最高",id:"avgscore"}],buyCanUse:{name:"随买随用",id:-1,value:"buyCanUse",isSelected:!1,type:"buyCanUse"},externalList:[],navBarHeight:l?r.get("navBarHeight"):44,newStyle:""},selectedFilters:{},subCate:{},attached:function(){this.initTabFilter()},methods:{initTabFilter:function(){var t=this;this.initSelectedFilters(),Promise.all([this.getSelectorCates(),this.getSeletorAreas()]).then((function(){t.getExternalLists().then((function(){var e=Boolean(t.data.externalList.length);t.triggerEvent("initTab",e)})),(0,a.handleListType)(t.data.sortsList,"sort"),t.initListFilter()}))},initSelectedFilters:function(){this.selectedFilters={cateId:this.data.cateId,areaId:-1,sort:"smart",buyCanUse:-1,subSortKey:-1,subSortType:""}},initListFilter:function(){if(this.data.catesList.length){var t=(0,a.getSelectedCatesById)(this.data.catesList,this.data.cateId),e=t.length;(0,a.handleSeletedStatus)(this.data.catesList,t),this.data.filterTabList[0]=e?t[e-1]:this.data.catesList[0]}this.data.filterTabList=[this.data.filterTabList[0],this.data.areasList[0],this.data.sortsList[0],this.data.buyCanUse],this.setData({filterTabList:this.data.filterTabList,sortsList:this.data.sortsList,catesList:this.data.catesList})},getSelectorCates:function(){var t=this;return(0,e.getCatesMenu)().then((function(e){e&&e.length&&(e[0].isSelected=!0,e[0].isFirst=!0,t.data.catesList=e,(0,a.handleListType)(t.data.catesList,"cate"),t.setData({catesList:t.data.catesList}))}))},getSeletorAreas:function(t){var s=this;void 0===t&&(t={});var i={cateId:t.id||this.data.cateId};return(0,e.getAreaMenu)(i).then((function(t){t&&t.length&&(t[0].isSelected=!0,t[0].isFirst=!0,s.data.areasList=t,(0,a.handleListType)(s.data.areasList,"area"),s.setData({areasList:s.data.areasList}))}))},getExternalLists:function(t){var a=this,s={cateId:t||this.data.cateId};return this.setData({externalList:[]}),(0,e.getExternalFilters)(s).then((function(t){t&&t.length&&(t.forEach((function(t){t.id=t.selectKeyVal})),a.setData({externalList:t}))}))},clickFilterTab:function(t){var e,a=this.data.activeFilter===t.detail.type?"":t.detail.type;this.setData({activeFilter:a}),"buyCanUse"===t.detail.type?(this.selectItem(t.detail.type),e=i({nonScrollable:!1},t.detail)):e=i({nonScrollable:""!==a},t.detail),this.triggerEvent("clickTab",e)},mvFilterTab:function(){this.triggerEvent("mgeMvFilterTab")},selectItem:function(t){var e=this,s={},r=this.data.activeFilter,l={cate:{index:0,name:"catesList"},area:{index:1,name:"areasList"},sort:{index:2,name:"sortsList"},buyCanUse:{index:3,name:"buyCanUse"}},n=t&&t.detail&&t.detail[0],d=l[r]&&l[r].index||0,c=l[r]&&l[r].name||"";this.closeSelectList(),"buyCanUse"===r||this.data.filterTabList[d].id!==n.id?("cate"===r?((0,a.handleSeletedStatus)(this.data.catesList,t.detail),(0,a.initSelectedStatus)(this.data.sortsList),this.initSelectedFilters(),this.data.buyCanUse.id=-1,this.data.buyCanUse.isSelected=!1,this.data.sortsList[0].isSelected=!0,this.subCate={},Promise.all([this.getSeletorAreas(n),this.getExternalLists(n.id)]).then((function(){e.data.filterTabList=[n,e.data.areasList[0],e.data.sortsList[0],e.data.buyCanUse];var t=Boolean(e.data.externalList.length);e.setData({filterTabList:e.data.filterTabList,catesList:e.data.catesList,sortsList:e.data.sortsList,externalList:e.data.externalList});var a={cateId:n.id,areaId:e.data.areasList[0].id,sort:e.data.sortsList[0].id,buyCanUse:e.data.buyCanUse.id};e.selectedFilters=i({},e.selectedFilters,a),s={selectedFilters:e.selectedFilters,hasExternalList:t,nonScrollable:!1},e.triggerEvent("selectItem",s)})).catch((function(){}))):"area"===r||"sort"===r?((0,a.handleSeletedStatus)(this.data[c],t.detail),this.data.filterTabList[d]=n,this.setData({filterTabList:this.data.filterTabList,areasList:this.data.areasList,sortsList:this.data.sortsList}),this.selectedFilters.areaId=this.data.filterTabList[1]&&this.data.filterTabList[1].id,this.selectedFilters.sort=this.data.filterTabList[2]&&this.data.filterTabList[2].id):"buyCanUse"===r&&this.data.filterTabList[3]&&(this.data.filterTabList[3].id=-this.data.filterTabList[3].id,this.data.filterTabList[3].isSelected=!this.data.filterTabList[3].isSelected,this.setData({buyCanUse:this.data.filterTabList[3],filterTabList:this.data.filterTabList}),this.selectedFilters.buyCanUse=this.data.filterTabList[3].id),"cate"!==r&&(s={selectedFilters:this.selectedFilters,hasExternalList:Boolean(this.data.externalList.length),nonScrollable:!1},this.triggerEvent("selectItem",s))):this.triggerEvent("clickTab",{nonScrollable:!1})},clickExternalFilter:function(t){var e=t.currentTarget.dataset,s=e.filter,r=e.index;s.isSelected?(this.subCate={},this.data.externalList[r].isSelected=!1):((0,a.handleSeletedStatus)(this.data.externalList,[s]),this.subCate={subSortType:"cateId",subSortKey:s.selectKeyVal}),this.selectedFilters=i({},this.selectedFilters,this.subCate);var l={selectedFilters:this.selectedFilters,hasExternalList:!0,title:s.name,index:r};this.setData({externalList:this.data.externalList}),this.triggerEvent("selectItem",l)},closeSelectList:function(){this.setData({activeFilter:""})},clickMask:function(){this.closeSelectList(),this.triggerEvent("clickTab",{nonScrollable:!1})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/business-relevant-components/filter-tab/filter-tab.js'});require("ticket/components/business-relevant-components/filter-tab/filter-tab.js");