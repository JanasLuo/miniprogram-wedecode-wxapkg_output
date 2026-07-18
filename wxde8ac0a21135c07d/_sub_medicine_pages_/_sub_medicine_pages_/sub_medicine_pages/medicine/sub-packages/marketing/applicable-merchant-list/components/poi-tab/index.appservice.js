$gwx63_XC_191=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_191 || [];
function gz$gwx63_XC_191_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_191_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_191_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_191_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs'])
Z([3,'tab-list-vertical'])
Z([1,true])
Z([[7],[3,'scrollLeft']])
Z([3,'true'])
Z(z[4])
Z([1,false])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'isHMEnv']],[[2,'>'],[[6],[[7],[3,'poiList']],[3,'length']],[1,2]]],[1,'padding-right: 60rpx'],[1,'']])
Z([3,'poiIndex'])
Z([3,'poiInfo'])
Z([[7],[3,'poiList']])
Z([[6],[[7],[3,'poiInfo']],[3,'index']])
Z([3,'tabClick'])
Z([3,'cell-wrap'])
Z([[7],[3,'poiIndex']])
Z([[7],[3,'poiInfo']])
Z([3,'syncCellHeight'])
Z([3,'poiTab'])
Z([[7],[3,'imgCellHeight']])
Z(z[15])
Z([[7],[3,'selectedTabPoiInfo']])
Z([[2,'>'],[[6],[[7],[3,'poiList']],[3,'length']],[1,2]])
Z([[6],[[7],[3,'lxPoiTabExpandArrowFields']],[3,'cid']])
Z([[6],[[7],[3,'lxPoiTabExpandArrowFields']],[3,'click']])
Z(z[22])
Z([3,'tabExpand'])
Z([3,'right-expand-area'])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'isiOS']],[[7],[3,'cellHeight']],[[2,'+'],[[7],[3,'cellHeight']],[1,1]]],[3,'px']])
Z(z[22])
Z(z[22])
Z([[6],[[7],[3,'lxPoiTabExpandArrowFields']],[3,'view']])
Z([3,'down-arrow'])
Z(z[31])
Z([3,'https://p1.meituan.net/travelcube/b55a426982382ee59e7ce767a43b6b4c239.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_191_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_191_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_191=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_191=true;
var x=['./sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_191_1()
var f36B=_n('view')
_rz(z,f36B,'class',0,e,s,gg)
var h56B=_mz(z,'scroll-view',['class',1,'enhanced',1,'scrollLeft',2,'scrollWithAnimation',3,'scrollX',4,'showScrollbar',5,'style',6],[],e,s,gg)
var o66B=_v()
_(h56B,o66B)
var c76B=function(l96B,o86B,a06B,gg){
var eB7B=_mz(z,'view',['bind:tap',12,'class',1,'data-index',2,'data-poi-info',3],[],l96B,o86B,gg)
var bC7B=_mz(z,'poi-cell',['bind:syncCellHeight',16,'cellFrom',1,'imgCellHeight',2,'poiInfo',3,'selectedTabPoiInfo',4],[],l96B,o86B,gg)
_(eB7B,bC7B)
_(a06B,eB7B)
return a06B
}
o66B.wxXCkey=4
_2z(z,10,c76B,e,s,gg,o66B,'poiInfo','poiIndex','{{ poiInfo.index }}')
_(f36B,h56B)
var c46B=_v()
_(f36B,c46B)
if(_oz(z,21,e,s,gg)){c46B.wxVkey=1
var oD7B=_mz(z,'lx-event',['cid',22,'click',1,'pageName',2],[],e,s,gg)
var xE7B=_mz(z,'view',['bind:tap',25,'class',1,'style',2],[],e,s,gg)
var oF7B=_mz(z,'lx-event',['cid',28,'pageName',1,'view',2],[],e,s,gg)
var fG7B=_mz(z,'image',['alt',31,'class',1,'src',2],[],e,s,gg)
_(oF7B,fG7B)
_(xE7B,oF7B)
_(oD7B,xE7B)
_(c46B,oD7B)
}
c46B.wxXCkey=1
c46B.wxXCkey=3
_(r,f36B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_191";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_191();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.wxml'] = [$gwx63_XC_191, './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.wxml'] = $gwx63_XC_191( './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.js";define("sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../../../base/commonComponent-require.js")),i=e(require("../../../../../base/context/index.js"));Component({behaviors:[n.default],properties:{poiList:{type:Array,value:[]},selectedTabPoiInfo:{type:Object,value:{}},selectedTabIndex:{type:Number,value:0,observer:function(){return r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()}},lxPoiTabExpandArrowFields:{type:Object,value:{}},isHMEnv:{type:Boolean,value:!1}},data:{imgCellHeight:0,cellHeight:0,scrollLeft:0,isiOS:i.default.isiOS},methods:{tabExpand:function(){this.triggerEvent("handleTabExpand")},tabClick:function(e){var t=e.currentTarget.dataset,r=t.poiInfo,n=t.index;r&&this.triggerEvent("handleTabChoose",{poiInfo:r,index:n})},getCellWidthWithMargin:function(){var e=this;return new Promise((function(t){var r=e.createSelectorQuery();r&&r.select("#poi-tab-list-wrapper").boundingClientRect((function(r){if(r){var n=null==r?void 0:r.width,i=e.data.poiList.length,a=Math.ceil(n/i);t(a||168)}t(168)})).exec()}))},caculateScollLeft:function(e){var n=this;return r(t().mark((function r(){var i,a,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.getCellWidthWithMargin();case 2:if(i=t.sent,a=Math.ceil(i/2),l=e>1?i:a,!(e>1)){t.next=7;break}return t.abrupt("return",a+(e-1)*l);case 7:return t.abrupt("return",e*l);case 8:case"end":return t.stop()}}),r)})))()},syncCellHeight:function(e){var t=e.detail,r=t.imgCellHeight,n=t.cellHeight;r&&r>0&&n&&n>0&&this.setData({imgCellHeight:r,cellHeight:n})}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.js'});require("sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/components/poi-tab/index.js");