$gwx35_XC_195=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_195 || [];
function gz$gwx35_XC_195_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_195_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_195_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_195_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTouchMove'])
Z([3,'page-header'])
Z([a,[3,'height:'],[[7],[3,'pageHeaderHeight']],[3,'px;background-color:rgba(255,255,255,'],[[7],[3,'pageHeaderBg']],[3,');']])
Z([a,[3,'page-header-inner '],[[2,'?:'],[[7],[3,'isHourRoom']],[1,'hour-room-inner'],[1,'']]])
Z([a,z[2][1],[[7],[3,'navHeight']],[3,'px;']])
Z([[7],[3,'isShowBackIcon']])
Z([3,'navigateBack'])
Z([a,[3,'page-header-back '],[[2,'?:'],[[2,'>='],[[7],[3,'pageHeaderBg']],[1,1]],[1,'page-header-back-scroll'],[1,'']]])
Z([a,z[7][1],z[7][2]])
Z([3,'visibility: hidden;'])
Z([3,'page-header-title'])
Z([a,[3,'opacity:'],z[2][4],[3,';']])
Z([3,'page-header-name'])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'poiInfo']],[3,'hotelStar']]],[1,'max-width:100%;'],[1,'']])
Z([3,'page-header-name-text'])
Z([a,[[2,'||'],[[7],[3,'hasDiscountNav']],[1,'']],[[6],[[7],[3,'poiInfo']],[3,'name']]])
Z([[6],[[7],[3,'poiInfo']],[3,'hotelStar']])
Z([3,'page-header-type'])
Z([a,[3,'['],[[6],[[7],[3,'poiInfo']],[3,'hotelStar']],[3,']']])
Z([3,'page-header-collect-wrap'])
Z([[2,'&&'],[[7],[3,'collectionvisiable']],[[7],[3,'isLogin']]])
Z([3,'clickCollection'])
Z([a,[3,'page-header-collect '],[[2,'?:'],[[2,'>='],[[7],[3,'pageHeaderBg']],[1,1]],[1,'page-header-collect-scroll'],[1,'']]])
Z([3,'page-header-collect-icon'])
Z([a,[3,'background-image:url('],[[2,'?:'],[[7],[3,'collectionStatus']],[[7],[3,'collectedImg']],[[7],[3,'notCollectedImg']]],z[2][5]])
Z([[2,'!'],[[7],[3,'isHourRoom']]])
Z([3,'page-nav'])
Z([a,z[11][1],z[2][4],z[11][3]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'navBar']])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'visiable']])
Z([3,'changeNav'])
Z([3,'page-nav-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'currentNav']]],[1,'active'],[1,'']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_195_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_195_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_195=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_195=true;
var x=['./hotel/pages/poi/components/page-header/page-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_195_1()
var t9XE=_mz(z,'view',['catchtouchmove',0,'class',1,'style',1],[],e,s,gg)
var bAYE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oBYE=_v()
_(bAYE,oBYE)
if(_oz(z,5,e,s,gg)){oBYE.wxVkey=1
var xCYE=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
_(oBYE,xCYE)
}
else{oBYE.wxVkey=2
var oDYE=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
_(oBYE,oDYE)
}
var fEYE=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var hGYE=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var oHYE=_n('text')
_rz(z,oHYE,'class',14,e,s,gg)
var cIYE=_oz(z,15,e,s,gg)
_(oHYE,cIYE)
_(hGYE,oHYE)
_(fEYE,hGYE)
var cFYE=_v()
_(fEYE,cFYE)
if(_oz(z,16,e,s,gg)){cFYE.wxVkey=1
var oJYE=_n('view')
_rz(z,oJYE,'class',17,e,s,gg)
var lKYE=_oz(z,18,e,s,gg)
_(oJYE,lKYE)
_(cFYE,oJYE)
}
cFYE.wxXCkey=1
_(bAYE,fEYE)
var aLYE=_n('view')
_rz(z,aLYE,'class',19,e,s,gg)
var tMYE=_v()
_(aLYE,tMYE)
if(_oz(z,20,e,s,gg)){tMYE.wxVkey=1
var eNYE=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var bOYE=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
_(eNYE,bOYE)
_(tMYE,eNYE)
}
tMYE.wxXCkey=1
_(bAYE,aLYE)
oBYE.wxXCkey=1
_(t9XE,bAYE)
var e0XE=_v()
_(t9XE,e0XE)
if(_oz(z,25,e,s,gg)){e0XE.wxVkey=1
var oPYE=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var xQYE=_v()
_(oPYE,xQYE)
var oRYE=function(cTYE,fSYE,hUYE,gg){
var cWYE=_v()
_(hUYE,cWYE)
if(_oz(z,32,cTYE,fSYE,gg)){cWYE.wxVkey=1
var oXYE=_mz(z,'view',['catchtap',33,'class',1,'data-id',2,'data-name',3],[],cTYE,fSYE,gg)
var lYYE=_n('text')
_rz(z,lYYE,'class',37,cTYE,fSYE,gg)
var aZYE=_oz(z,38,cTYE,fSYE,gg)
_(lYYE,aZYE)
_(oXYE,lYYE)
_(cWYE,oXYE)
}
cWYE.wxXCkey=1
return hUYE
}
xQYE.wxXCkey=2
_2z(z,30,oRYE,e,s,gg,xQYE,'item','index','index')
_(e0XE,oPYE)
}
e0XE.wxXCkey=1
_(r,t9XE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_195";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_195();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/poi/components/page-header/page-header.wxml'] = [$gwx35_XC_195, './hotel/pages/poi/components/page-header/page-header.wxml'];else __wxAppCode__['hotel/pages/poi/components/page-header/page-header.wxml'] = $gwx35_XC_195( './hotel/pages/poi/components/page-header/page-header.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/pages/poi/components/page-header/page-header.wxss'] = setCssToHead([".",[1],"page-header{left:0;position:fixed;top:0;width:100%;z-index:1001}\n.",[1],"page-header-inner{align-items:center;bottom:36px;display:flex;justify-content:space-between;padding:0 ",[0,32],";position:absolute;width:calc(100% - ",[0,32],")}\n.",[1],"page-header .",[1],"hour-room-inner{bottom:0}\n.",[1],"page-header-back{background-image:url(https://p0.meituan.net/travelcube/9370f023d249230634636013eb51e1fb469.png);background-size:cover;height:",[0,48],";width:",[0,48],"}\n.",[1],"page-header-back-scroll{background-image:url(https://p0.meituan.net/travelcube/ee153d2970b3a2cf066b9f2829876c6f271.png)}\n.",[1],"page-header-title{align-items:center;color:#202020;display:flex;flex:1;font-family:PingFangSC-Medium;font-size:",[0,26],";width:",[0,167],"}\n.",[1],"page-header-name{max-width:calc(100% - ",[0,130],")}\n.",[1],"page-header-name-text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"page-header-type{width:",[0,130],"}\n.",[1],"page-header-collect-wrap{margin-right:110px;z-index:99}\n.",[1],"page-header-collect,.",[1],"page-header-collect-wrap{align-items:center;display:flex;height:",[0,60],";justify-content:center;width:",[0,60],"}\n.",[1],"page-header-collect{background-color:hsla(0,0%,100%,.6);border:0;border-radius:50%}\n.",[1],"page-header-collect-scroll{background-color:#fff;border:",[0,1]," solid #ebebeb;box-sizing:border-box}\n.",[1],"page-header-collect-icon{background-size:cover;height:",[0,52],";width:",[0,52],"}\n.",[1],"page-nav{bottom:0;box-sizing:border-box;display:flex;height:36px;line-height:36px;position:absolute;width:100%}\n.",[1],"page-nav-item{align-items:center;color:#202020;display:flex;flex:1;justify-content:center}\n.",[1],"page-nav-item wx-text{font-family:PingFangSC-Light;font-size:14px;position:relative}\n.",[1],"page-nav-item .",[1],"active{color:#f9504c;font-family:PingFangSC-Medium}\n.",[1],"page-nav-item .",[1],"active::after{background-image:linear-gradient(-270deg,#f9504c 4%,#fb653d);border-radius:",[0,10],";bottom:0;content:\x22\x22;height:",[0,4],";left:0;position:absolute;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./hotel/pages/poi/components/page-header/page-header.wxss:1:1511)",{path:"./hotel/pages/poi/components/page-header/page-header.wxss"});
}