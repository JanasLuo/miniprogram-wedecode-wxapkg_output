$gwx70_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_4 || [];
function gz$gwx70_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'switchTab'])
Z([[7],[3,'rd']])
Z([[7],[3,'slotNames']])
Z([3,'padding:0 71rpx;'])
Z([[7],[3,'tabs']])
Z([[7],[3,'myDataList']])
Z([3,'index'])
Z([3,'data-list'])
Z([[6],[[7],[3,'slotNames']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'length']])
Z([3,'scroll-list'])
Z([3,'true'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[7],[3,'item']])
Z(z[3])
Z([[7],[3,'index']])
Z([[7],[3,'wxAvatarUrl']])
Z([[7],[3,'activeType']])
Z(z[15])
Z(z[3])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'loading']],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'updating']]])
Z([[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'error']])
Z([3,'refreshPage'])
Z([3,'重试'])
Z([[6],[[7],[3,'errCode']],[[7],[3,'index']]])
Z([3,'网络有点慢哦，请点击重试'])
Z([1,true])
Z([3,'goHome'])
Z([3,'去逛逛'])
Z([3,'这里什么也没有哦'])
Z(z[28])
Z([[7],[3,'userInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_4=true;
var x=['./pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_4_1()
var lCB=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,lCB)
var aDB=_mz(z,'tabs',['bind:switchTab',2,'rd',1,'slotNames',2,'tabStyle',3,'titleList',4],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_mz(z,'view',['class',9,'slot',1],[],oHB,bGB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,11,oHB,bGB,gg)){cLB.wxVkey=1
var hMB=_mz(z,'scroll-view',['class',12,'scrollY',1],[],oHB,bGB,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,14,oHB,bGB,gg)){oNB.wxVkey=1
var cOB=_mz(z,'group-detail',['groupList',15,'rd',1,'type',2,'wxAvatarUrl',3],[],oHB,bGB,gg)
_(oNB,cOB)
}
else{oNB.wxVkey=2
var oPB=_mz(z,'prize-detail',['activeType',19,'prizeList',1,'rd',2],[],oHB,bGB,gg)
_(oNB,oPB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
oNB.wxXCkey=3
_(cLB,hMB)
}
else{cLB.wxVkey=2
var lQB=_v()
_(cLB,lQB)
if(_oz(z,22,oHB,bGB,gg)){lQB.wxVkey=1
}
else if(_oz(z,23,oHB,bGB,gg)){lQB.wxVkey=2
var aRB=_mz(z,'error',['bind:confirm',24,'confirmText',1,'errCode',2,'errText',3,'isFull',4],[],oHB,bGB,gg)
_(lQB,aRB)
}
else{lQB.wxVkey=3
var tSB=_mz(z,'error',['bind:confirm',29,'confirmText',1,'errText',2,'isFull',3],[],oHB,bGB,gg)
_(lQB,tSB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
lQB.wxXCkey=3
}
cLB.wxXCkey=1
cLB.wxXCkey=3
cLB.wxXCkey=3
_(xIB,fKB)
return xIB
}
tEB.wxXCkey=4
_2z(z,7,eFB,e,s,gg,tEB,'item','index','index')
_(r,aDB)
var eTB=_n('user-info')
_rz(z,eTB,'userInfoData',33,e,s,gg)
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = [$gwx70_XC_4, './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = $gwx70_XC_4( './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/pages/index/index.js";define("pages/marketing/glb_secondpage/fission_record/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../common/index").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/pages/index/index.js'});require("pages/marketing/glb_secondpage/fission_record/pages/index/index.js");