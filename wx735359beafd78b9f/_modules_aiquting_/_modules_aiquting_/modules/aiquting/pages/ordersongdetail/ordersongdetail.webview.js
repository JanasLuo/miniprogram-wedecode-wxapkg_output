$gwx1_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_35 || [];
function gz$gwx1_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([[7],[3,'network']])
Z([3,'order-song-detail'])
Z([[6],[[7],[3,'detailInfo']],[3,'title']])
Z([3,'avatar-wrap'])
Z([a,[3,'avatar '],[[7],[3,'type']]])
Z([[6],[[7],[3,'detailInfo']],[3,'pic']])
Z([3,'title'])
Z([a,[[6],[[7],[3,'detailInfo']],[3,'title']]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'detailInfo']],[3,'num']],[3,'首']])
Z([3,'orderedCountChange'])
Z([1,'Song'])
Z([[7],[3,'orderedSongIdList']])
Z([[7],[3,'songList']])
Z([1,false])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z([3,'network'])
Z(z[22])
Z(z[25])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_35=true;
var x=['./modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_35_1()
var oD2=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,oD2)
var lE2=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var aF2=_n('view')
_rz(z,aF2,'class',7,e,s,gg)
_(lE2,aF2)
_(r,lE2)
var cC2=_v()
_(r,cC2)
if(_oz(z,8,e,s,gg)){cC2.wxVkey=1
var tG2=_n('view')
_rz(z,tG2,'class',9,e,s,gg)
var eH2=_v()
_(tG2,eH2)
if(_oz(z,10,e,s,gg)){eH2.wxVkey=1
var bI2=_n('view')
_rz(z,bI2,'class',11,e,s,gg)
var oJ2=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(bI2,oJ2)
var xK2=_n('view')
_rz(z,xK2,'class',14,e,s,gg)
var oL2=_oz(z,15,e,s,gg)
_(xK2,oL2)
_(bI2,xK2)
var fM2=_n('view')
_rz(z,fM2,'class',16,e,s,gg)
var cN2=_oz(z,17,e,s,gg)
_(fM2,cN2)
_(bI2,fM2)
_(eH2,bI2)
}
var hO2=_mz(z,'songlist',['bindOrderedCountChange',18,'listType',1,'orderedSongIdList',2,'songs',3],[],e,s,gg)
_(tG2,hO2)
var oP2=_mz(z,'tms-overlay',['hideOnTap',22,'lockScroll',1,'show',2],[],e,s,gg)
var cQ2=_n('orderedbtn-tip')
_rz(z,cQ2,'orderedCount',25,e,s,gg)
_(oP2,cQ2)
_(tG2,oP2)
eH2.wxXCkey=1
_(cC2,tG2)
}
else{cC2.wxVkey=2
var oR2=_n('view')
_rz(z,oR2,'class',26,e,s,gg)
var lS2=_n('network')
_rz(z,lS2,'showBtn',27,e,s,gg)
_(oR2,lS2)
_(cC2,oR2)
}
var aT2=_n('orderedbtn')
_rz(z,aT2,'orderedCount',28,e,s,gg)
_(r,aT2)
var tU2=_n('orderlimitdialog')
_rz(z,tU2,'bind:updateVersion',29,e,s,gg)
_(r,tU2)
cC2.wxXCkey=1
cC2.wxXCkey=3
cC2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'] = [$gwx1_XC_35, './modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'] = $gwx1_XC_35( './modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.wxss'] = setCssToHead(["body{background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"order-song-detail{padding:0 ",[0,40],"}\n.",[1],"avatar-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"avatar{height:",[0,216],";margin-bottom:",[0,14],";width:",[0,216],"}\n.",[1],"avatar.",[1],"Singer{border-radius:50%}\n.",[1],"avatar-wrap .",[1],"title{color:rgba(0,0,0,.9);font-size:",[0,32],";font-weight:500;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"avatar-wrap .",[1],"num{color:rgba(0,0,0,.4);font-size:",[0,28],";font-weight:400}\n.",[1],"network{height:",[0,500],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/aiquting/pages/ordersongdetail/ordersongdetail.wxss:1:1)",{path:"./modules/aiquting/pages/ordersongdetail/ordersongdetail.wxss"});
}