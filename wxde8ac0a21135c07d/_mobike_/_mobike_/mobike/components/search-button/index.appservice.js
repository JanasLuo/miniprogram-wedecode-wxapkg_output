$gwx36_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_38 || [];
function gz$gwx36_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowNewSearchBtn']])
Z([[7],[3,'title']])
Z([3,'welcome-icon'])
Z([3,'https://p0.meituan.net/travelcube/6ba4d7e68fab4eb9ebdaa3e00acc05a72684.png'])
Z([3,'search-content'])
Z([[7],[3,'message']])
Z([[6],[[7],[3,'button']],[3,'name']])
Z([3,'buttonClick'])
Z([3,'reminder-btn'])
Z([[6],[[7],[3,'button']],[3,'action']])
Z([[6],[[7],[3,'button']],[3,'actionData']])
Z([3,'reminder-btn-icon'])
Z([3,'https://p1.meituan.net/travelcube/6d71bf6c0e543a7606e692cb308a4071334.png'])
Z([3,'onSearchButtonTap'])
Z([a,[3,'search-button '],[[2,'?:'],[[7],[3,'isShowNewSearchBtn']],[1,'search-button-wider'],[1,'']]])
Z([3,'3'])
Z([3,'search-button-icon'])
Z([[7],[3,'iconPath']])
Z([[6],[[7],[3,'carouselData']],[3,'length']])
Z(z[13])
Z([3,'search-button'])
Z(z[15])
Z(z[16])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_38=true;
var x=['./mobike/components/search-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_38_1()
var oDDB=_v()
_(r,oDDB)
if(_oz(z,0,e,s,gg)){oDDB.wxVkey=1
var cEDB=_v()
_(oDDB,cEDB)
if(_oz(z,1,e,s,gg)){cEDB.wxVkey=1
var oFDB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(cEDB,oFDB)
}
var lGDB=_n('view')
_rz(z,lGDB,'class',4,e,s,gg)
var aHDB=_v()
_(lGDB,aHDB)
if(_oz(z,5,e,s,gg)){aHDB.wxVkey=1
var tIDB=_v()
_(aHDB,tIDB)
if(_oz(z,6,e,s,gg)){tIDB.wxVkey=1
var eJDB=_mz(z,'view',['bindtap',7,'class',1,'data-action',2,'data-actiondata',3],[],e,s,gg)
var bKDB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(eJDB,bKDB)
_(tIDB,eJDB)
}
tIDB.wxXCkey=1
tIDB.wxXCkey=3
}
var oLDB=_mz(z,'view',['bindtap',13,'class',1,'data-idx',2],[],e,s,gg)
var oNDB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(oLDB,oNDB)
var xMDB=_v()
_(oLDB,xMDB)
if(_oz(z,18,e,s,gg)){xMDB.wxVkey=1
}
xMDB.wxXCkey=1
_(lGDB,oLDB)
aHDB.wxXCkey=1
aHDB.wxXCkey=3
_(oDDB,lGDB)
cEDB.wxXCkey=1
cEDB.wxXCkey=3
}
else{oDDB.wxVkey=2
var fODB=_mz(z,'view',['bindtap',19,'class',1,'data-idx',2],[],e,s,gg)
var cPDB=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(fODB,cPDB)
_(oDDB,fODB)
}
oDDB.wxXCkey=1
oDDB.wxXCkey=3
oDDB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/components/search-button/index.wxml'] = [$gwx36_XC_38, './mobike/components/search-button/index.wxml'];else __wxAppCode__['mobike/components/search-button/index.wxml'] = $gwx36_XC_38( './mobike/components/search-button/index.wxml' );
	;__wxRoute = "mobike/components/search-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/components/search-button/index.js";define("mobike/components/search-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,i=require("../../utils/main"),a=(e=require("../../store/view/main"))&&e.__esModule?e:{default:e};require("../../app"),t=["输入目的地"],(0,i.MComponent)({behaviors:[i.storeBindingsBehavior],storeBindings:{store:a.default,fields:["state","subState","tabIndex"]},oldSearchData:{},data:{iconPath:"https://p0.meituan.net/travelcube/6a8f7baa647d1b41e2d6f8d21075a927839.png",title:"",message:"",button:{},carouselData:t},properties:{searchData:{type:Object,value:{},observer:function(t){i.is.empty(t)||i.is.equal(this.oldSearchData,t)||(this.showReport(),this.oldSearchData=t)}},isShowNewSearchBtn:{type:Boolean,value:!1},searchButtonData:{type:Object,value:{},observer:function(e){var a=null!=e?e:{},o=a.title,r=void 0===o?"Hi,欢迎用车～":o,s=a.message,n=a.button,d=a.popularPlaceNames,c=void 0===d?t:d;s=(0,i.richTextParser)("".concat(s||"").replace(/'/g,'"')||""),this.setData({title:r,message:s,button:n,carouselData:c})}}},methods:{onSearchButtonTap:function(t){var e,i,a,o=t.currentTarget.dataset||{};e=o.action,i=o.actiondata,a=o.idx,this.triggerEvent("onSideControlTap",{idx:a,action:e,actionData:i}),this.clickReport()},showReport:function(){var t,e,a,o;i.is.empty(this.getCid())||i.lx.moduleView("b_mobaidanche_v0gfuo7t_mv",{biz_type:null!==(t=null===(e=this.properties.searchData)||void 0===e?void 0:e.biz_type)&&void 0!==t?t:"",order_id:null!==(a=null===(o=this.properties.searchData)||void 0===o?void 0:o.order_id)&&void 0!==a?a:"",u_profile:this.properties.isShowNewSearchBtn?1:0},{cid:this.getCid()})},clickReport:function(){var t,e,a,o;i.is.empty(this.getCid())||i.lx.moduleClick("b_mobaidanche_v0gfuo7t_mc",{biz_type:null!==(t=null===(e=this.properties.searchData)||void 0===e?void 0:e.biz_type)&&void 0!==t?t:"",order_id:null!==(a=null===(o=this.properties.searchData)||void 0===o?void 0:o.order_id)&&void 0!==a?a:"",u_profile:this.properties.isShowNewSearchBtn?1:0},{cid:this.getCid()})},getCid:function(){var t,e,i="";return"bigMap"===a.default.state&&"unlockConfirm"===a.default.subState?i=2===(null===(t=this.properties.searchData)||void 0===t?void 0:t.biz_type)?"c_mobaidanche_SPOCK_UNLOCK_PAGE":"c_mobaidanche_lm78ryqp":"bigMap"===a.default.state?i="c_mobaidanche_46pvd9jm":"riding"===a.default.state&&(i=2===Number(null===(e=this.properties.searchData)||void 0===e?void 0:e.biz_type)?"c_mobaidanche_SPOCK_RIDING_PAGE":"c_mobaidanche_CUSTOMER_RIDING_PAGE"),i},buttonClick:function(){var t,e,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=null!==(t=null===(e=a.currentTarget)||void 0===e?void 0:e.dataset)&&void 0!==t?t:{},r=o.action,s=o.actiondata;switch(r){case 2:s&&(0,i.superNavigate)(s)}}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobike/components/search-button/index.js'});require("mobike/components/search-button/index.js");