$gwx35_XC_129=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_129 || [];
function gz$gwx35_XC_129_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_129_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_129_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_129_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'houndred-room'])
Z([3,'houndred-room-tabs'])
Z([3,'true'])
Z([[7],[3,'landmarkItems']])
Z([3,'index'])
Z([3,'navChange'])
Z([a,[3,'tab-item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'navIndex']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'reportMarkMV'])
Z([[8],'right',[[2,'-'],[1,24]]])
Z([[9],[[8],'name',[[6],[[7],[3,'item']],[3,'name']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'houndred-room-body'])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z([[7],[3,'isShowGoods']])
Z([3,'body-left'])
Z(z[4])
Z([3,'poiCell'])
Z([[7],[3,'poiCells']])
Z([3,'onTapPoiCell'])
Z([[6],[[7],[3,'poiCell']],[3,'poiId']])
Z([[6],[[7],[3,'poiCell']],[3,'propagateData']])
Z([3,'reportPoiCellMV'])
Z([[8],'top',[1,0]])
Z([[8],'poiId',[[6],[[7],[3,'poiCell']],[3,'poiId']]])
Z([[7],[3,'poiCell']])
Z([3,'small'])
Z([3,'reportMoreBtnMV'])
Z(z[22])
Z([3,'clickMoreRoom'])
Z([3,'body-right'])
Z([3,'more-icon'])
Z([3,'https://p0.meituan.net/ingee/9cbc0d38b01702a4c925db853a290e48763.png'])
Z([3,'no-goods-icon'])
Z([3,'https://p0.meituan.net/ingee/9d35a9e744ffa2aa71db4a34930dd64c29436.png'])
Z([3,'loading-icon'])
Z([3,'https://p0.meituan.net/ingee/1f070cb6854350631f96997d0b02d76e12343.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_129_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_129_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_129=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_129=true;
var x=['./hotel/pages/home/components/hundred-room/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_129_1()
var ePLB=_n('view')
_rz(z,ePLB,'class',0,e,s,gg)
var bQLB=_mz(z,'scroll-view',['class',1,'scrollX',1],[],e,s,gg)
var oRLB=_v()
_(bQLB,oRLB)
var xSLB=function(fULB,oTLB,cVLB,gg){
var oXLB=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],fULB,oTLB,gg)
var cYLB=_mz(z,'view-mv',['bind:reportMV',8,'margins',1,'mvData',2],[],fULB,oTLB,gg)
_(oXLB,cYLB)
_(cVLB,oXLB)
return cVLB
}
oRLB.wxXCkey=4
_2z(z,3,xSLB,e,s,gg,oRLB,'item','index','index')
_(ePLB,bQLB)
var oZLB=_n('view')
_rz(z,oZLB,'class',11,e,s,gg)
var l1LB=_v()
_(oZLB,l1LB)
if(_oz(z,12,e,s,gg)){l1LB.wxVkey=1
var a2LB=_v()
_(l1LB,a2LB)
if(_oz(z,13,e,s,gg)){a2LB.wxVkey=1
var t3LB=_n('view')
_rz(z,t3LB,'class',14,e,s,gg)
var e4LB=_v()
_(t3LB,e4LB)
var b5LB=function(x7LB,o6LB,o8LB,gg){
var c0LB=_mz(z,'view',['bindtap',18,'data-poi-id',1,'data-propagate-data',2],[],x7LB,o6LB,gg)
var hAMB=_mz(z,'view-mv',['bind:reportMV',21,'margins',1,'mvData',2],[],x7LB,o6LB,gg)
var oBMB=_mz(z,'activity-goods',['poiCell',24,'size',1],[],x7LB,o6LB,gg)
_(hAMB,oBMB)
_(c0LB,hAMB)
_(o8LB,c0LB)
return o8LB
}
e4LB.wxXCkey=4
_2z(z,17,b5LB,e,s,gg,e4LB,'poiCell','index','')
var cCMB=_mz(z,'view-mv',['bind:reportMV',26,'margins',1],[],e,s,gg)
var oDMB=_mz(z,'view',['bindtap',28,'class',1],[],e,s,gg)
var lEMB=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(oDMB,lEMB)
_(cCMB,oDMB)
_(t3LB,cCMB)
_(a2LB,t3LB)
}
else{a2LB.wxVkey=2
var aFMB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(a2LB,aFMB)
}
a2LB.wxXCkey=1
a2LB.wxXCkey=3
a2LB.wxXCkey=3
}
else{l1LB.wxVkey=2
var tGMB=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(l1LB,tGMB)
}
l1LB.wxXCkey=1
l1LB.wxXCkey=3
l1LB.wxXCkey=3
_(ePLB,oZLB)
_(r,ePLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_129";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_129();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/home/components/hundred-room/index.wxml'] = [$gwx35_XC_129, './hotel/pages/home/components/hundred-room/index.wxml'];else __wxAppCode__['hotel/pages/home/components/hundred-room/index.wxml'] = $gwx35_XC_129( './hotel/pages/home/components/hundred-room/index.wxml' );
	;__wxRoute = "hotel/pages/home/components/hundred-room/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/home/components/hundred-room/index.js";define("hotel/pages/home/components/hundred-room/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{navIndex:0,isShowGoods:!1,isLoading:!1},properties:{title:String,subTitle:String,landmarkItems:Array,poiCells:{type:Array,value:[],observer:function(t){var a,i;(this.setData({isLoading:!1}),null!=t&&t.length)?this.setData({isShowGoods:!0}):(this.setData({isShowGoods:!1}),this.triggerEvent("homeLowPriceStatistics",{key:"MV_lowPriceRoomFull",data:{activity_type:2,tab_index:this.data.navIndex,tab_name:null===(a=this.data.landmarkItems)||void 0===a||null===(i=a[this.data.navIndex])||void 0===i?void 0:i.name}}))}}},methods:{navChange:function(t){var a=t.currentTarget.dataset;this.setData({navIndex:a.index,isLoading:!0}),this.triggerEvent("navChange",a)},clickMoreRoom:function(){var t,a,i,e,n=null===(t=this.data.landmarkItems)||void 0===t||null===(a=t[this.data.navIndex])||void 0===a?void 0:a.name;this.triggerEvent("homeLowPriceStatistics",{key:"MC_lowPriceMoreRoom",data:{activity_type:2,tab_index:this.data.navIndex,tab_name:n}}),this.triggerEvent("clickMoreRoom",{tab_id:null===(i=this.data.landmarkItems)||void 0===i||null===(e=i[this.data.navIndex])||void 0===e?void 0:e.id,tab_name:n})},onTapPoiCell:function(t){var a,i,e=t.currentTarget.dataset;this.triggerEvent("homeLowPriceStatistics",{key:"MC_lowPricePoi",data:{activity_type:2,poi_id:e.poiId,tab_index:this.data.navIndex,tab_name:null===(a=this.data.landmarkItems)||void 0===a||null===(i=a[this.data.navIndex])||void 0===i?void 0:i.name,unForceLogin:!0}}),e.poiId&&this.triggerEvent("clickPoiCell",e)},reportMoreBtnMV:function(){var t,a;this.triggerEvent("homeLowPriceStatistics",{key:"MV_lowPriceMoreRoom",data:{activity_type:2,tab_index:this.data.navIndex,tab_name:null===(t=this.data.landmarkItems)||void 0===t||null===(a=t[this.data.navIndex])||void 0===a?void 0:a.name}})},reportPoiCellMV:function(t){var a,i,e=t.detail;this.triggerEvent("homeLowPriceStatistics",{key:"MV_lowPricePoi",data:{poi_id:e.poiId,activity_type:2,tab_index:this.data.navIndex,tab_name:null===(a=this.data.landmarkItems)||void 0===a||null===(i=a[this.data.navIndex])||void 0===i?void 0:i.name}})},reportMarkMV:function(t){var a=t.detail;this.triggerEvent("homeLowPriceStatistics",{key:"MV_lowPriceHotItem",data:{tab_index:a.index,tab_name:a.name}})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/home/components/hundred-room/index.js'});require("hotel/pages/home/components/hundred-room/index.js");