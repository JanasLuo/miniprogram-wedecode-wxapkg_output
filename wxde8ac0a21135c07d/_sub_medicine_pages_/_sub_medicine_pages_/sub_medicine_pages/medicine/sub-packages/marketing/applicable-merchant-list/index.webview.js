$gwx63_XC_192=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_192 || [];
function gz$gwx63_XC_192_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'applicable-merchant-list-page product-set'])
Z([a,[3,'height:'],[[7],[3,'containerHeight']],[3,'px']])
Z([1,true])
Z([3,'flex-shrink: 0'])
Z([[7],[3,'title']])
Z([[2,'>'],[[6],[[7],[3,'poiList']],[3,'length']],[1,0]])
Z([3,'list-container'])
Z([3,'poi-tab-expand-container'])
Z([[7],[3,'tabExpand']])
Z([[7],[3,'address']])
Z([3,'handleTabChoose'])
Z([3,'handleTabCollapse'])
Z([[7],[3,'isHMEnv']])
Z([[7],[3,'poiList']])
Z([[7],[3,'selectedTabPoiInfo']])
Z([3,'celling-top'])
Z([a,[3,'opacity: '],[[2,'?:'],[[7],[3,'isCellingTop']],[1,1],[1,0]]])
Z(z[10])
Z([3,'handleTabExpand'])
Z(z[12])
Z([[7],[3,'lxPoiTabExpandArrowFields']])
Z(z[13])
Z([[7],[3,'selectedTabIndex']])
Z(z[14])
Z([3,'handleScroll'])
Z([3,'product-set-list'])
Z(z[25])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([3,'true'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'px;']])
Z([[7],[3,'couponInfo']])
Z([3,'location'])
Z([3,'tip'])
Z([3,'当前位置适用商家'])
Z([3,'address'])
Z([a,[3,'('],[[2,'||'],[[7],[3,'address']],[1,'定位失败']],[3,')']])
Z([3,'poi-tabs'])
Z([a,z[16][1],[[2,'?:'],[[7],[3,'isCellingTop']],[1,0],[1,1]]])
Z(z[10])
Z(z[18])
Z(z[12])
Z(z[20])
Z(z[13])
Z(z[22])
Z(z[14])
Z([3,'product-set-container'])
Z([a,[3,'padding-bottom: '],[[2,'?:'],[[7],[3,'isiOS']],[1,88],[1,58]],z[30][3]])
Z([[2,'!=='],[[6],[[7],[3,'productList']],[3,'length']],[1,0]])
Z([1,16])
Z([[7],[3,'currentPoiInfo']])
Z([[7],[3,'productList']])
Z([[2,'==='],[[6],[[7],[3,'productList']],[3,'length']],[1,0]])
Z([3,'no-products-empty-view'])
Z([[7],[3,'noProductEmptyView']])
Z([a,[3,'height: '],[[2,'-'],[[7],[3,'containerHeight']],[[7],[3,'poiTabTopHeight']]],z[30][3]])
Z(z[48])
Z([[7],[3,'loadingState']])
Z([3,'cart'])
Z([[7],[3,'pageConfig']])
Z([[2,'==='],[[6],[[7],[3,'poiList']],[3,'length']],[1,0]])
Z([3,'no-poi-empty-view'])
Z([[7],[3,'noPoiEmptyView']])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_192=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_192=true;
var x=['./sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml','../../../msc-components/component/base-view/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_192_1()
var cISD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJSD=e_[x[0]].j
var eNSD=_mz(z,'navigation-bar',['barShardowHidden',2,'style',1,'title',2],[],e,s,gg)
_(cISD,eNSD)
var lKSD=_v()
_(cISD,lKSD)
if(_oz(z,5,e,s,gg)){lKSD.wxVkey=1
var bOSD=_n('view')
_rz(z,bOSD,'class',6,e,s,gg)
var oPSD=_n('view')
_rz(z,oPSD,'class',7,e,s,gg)
var xQSD=_v()
_(oPSD,xQSD)
if(_oz(z,8,e,s,gg)){xQSD.wxVkey=1
var oRSD=_mz(z,'poi-tab-expand',['address',9,'bind:handleTabChoose',1,'bind:handleTabCollapse',2,'isHMEnv',3,'poiList',4,'selectedTabPoiInfo',5],[],e,s,gg)
_(xQSD,oRSD)
}
xQSD.wxXCkey=1
xQSD.wxXCkey=3
_(bOSD,oPSD)
var fSSD=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var cTSD=_mz(z,'poi-tab',['bind:handleTabChoose',17,'bind:handleTabExpand',1,'isHMEnv',2,'lxPoiTabExpandArrowFields',3,'poiList',4,'selectedTabIndex',5,'selectedTabPoiInfo',6],[],e,s,gg)
_(fSSD,cTSD)
_(bOSD,fSSD)
var hUSD=_mz(z,'scroll-view',['bindscroll',24,'class',1,'id',2,'scrollTop',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var oVSD=_n('coupon-show')
_rz(z,oVSD,'couponInfo',31,e,s,gg)
_(hUSD,oVSD)
var cWSD=_n('view')
_rz(z,cWSD,'class',32,e,s,gg)
var oXSD=_n('text')
_rz(z,oXSD,'class',33,e,s,gg)
var lYSD=_oz(z,34,e,s,gg)
_(oXSD,lYSD)
_(cWSD,oXSD)
var aZSD=_n('text')
_rz(z,aZSD,'class',35,e,s,gg)
var t1SD=_oz(z,36,e,s,gg)
_(aZSD,t1SD)
_(cWSD,aZSD)
_(hUSD,cWSD)
var e2SD=_mz(z,'view',['id',37,'style',1],[],e,s,gg)
var b3SD=_mz(z,'poi-tab',['bind:handleTabChoose',39,'bind:handleTabExpand',1,'isHMEnv',2,'lxPoiTabExpandArrowFields',3,'poiList',4,'selectedTabIndex',5,'selectedTabPoiInfo',6],[],e,s,gg)
_(e2SD,b3SD)
_(hUSD,e2SD)
var o4SD=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var x5SD=_v()
_(o4SD,x5SD)
if(_oz(z,48,e,s,gg)){x5SD.wxVkey=1
var c8SD=_mz(z,'waterfalls-flow-view',['dividerWidth',49,'poiInfo',1,'productList',2],[],e,s,gg)
_(x5SD,c8SD)
}
var o6SD=_v()
_(o4SD,o6SD)
if(_oz(z,52,e,s,gg)){o6SD.wxVkey=1
var h9SD=_mz(z,'empty-view',['class',53,'emptyView',1,'style',2],[],e,s,gg)
_(o6SD,h9SD)
}
var f7SD=_v()
_(o4SD,f7SD)
if(_oz(z,56,e,s,gg)){f7SD.wxVkey=1
var o0SD=_n('load-more-view')
_rz(z,o0SD,'state',57,e,s,gg)
_(f7SD,o0SD)
}
x5SD.wxXCkey=1
x5SD.wxXCkey=3
o6SD.wxXCkey=1
o6SD.wxXCkey=3
f7SD.wxXCkey=1
f7SD.wxXCkey=3
_(hUSD,o4SD)
_(bOSD,hUSD)
var cATD=_mz(z,'cart-ui',['id',58,'pageConfig',1],[],e,s,gg)
_(bOSD,cATD)
_(lKSD,bOSD)
}
var aLSD=_v()
_(cISD,aLSD)
if(_oz(z,60,e,s,gg)){aLSD.wxVkey=1
var oBTD=_mz(z,'empty-view',['class',61,'emptyView',1],[],e,s,gg)
_(aLSD,oBTD)
}
var tMSD=_v()
_(cISD,tMSD)
if(_oz(z,63,e,s,gg)){tMSD.wxVkey=1
var lCTD=_n('loading-view')
_(tMSD,lCTD)
}
_ic(x[1],e_,x[0],e,s,cISD,gg);
lKSD.wxXCkey=1
lKSD.wxXCkey=3
aLSD.wxXCkey=1
aLSD.wxXCkey=3
tMSD.wxXCkey=1
tMSD.wxXCkey=3
oJSD.pop()
_(r,cISD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_192";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_192();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'] = [$gwx63_XC_192, './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'] = $gwx63_XC_192( './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxss'] = setCssToHead([[2,"./sub_medicine_pages/medicine/app.wxss"],"body{background-color:#fff;overflow:hidden}\n.",[1],"applicable-merchant-list-page{display:flex;flex-direction:column;height:100%}\n.",[1],"applicable-merchant-list-page .",[1],"list-container{display:flex;flex:1;flex-flow:column;height:100%;position:relative}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"poi-tab-expand-container{display:flex;height:100%;position:absolute;top:0;z-index:1001}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"celling-top{position:absolute;top:0;width:100%;z-index:2}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-list{background:#f5f5f6;box-sizing:border-box;display:flex;flex-shrink:0;flex-wrap:wrap;height:100%}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-list .",[1],"location{align-items:center;background-color:#fff;display:flex;flex-direction:row;padding:",[0,24],";width:100%}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-list .",[1],"location .",[1],"tip{color:#222426;font-family:PingFangSC-Medium,sans-serif;font-size:",[0,24],";font-weight:500}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-list .",[1],"location .",[1],"address{color:#858687;font-family:PingFangSC-Regular,sans-serif;font-size:",[0,24],";font-weight:400}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-list .",[1],"product-set-container{align-content:center;box-sizing:border-box;display:flex;flex-flow:column;flex-shrink:0}\n.",[1],"applicable-merchant-list-page .",[1],"list-container .",[1],"product-set-holder{background-color:red;height:",[0,210],";margin-bottom:",[0,100],";width:100%}\n.",[1],"applicable-merchant-list-page .",[1],"no-poi-empty-view{background-color:#f4f4f4;flex:1}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxss:1:1)",{path:"./sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxss"});
}