$gwx56_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_61 || [];
function gz$gwx56_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs'])
Z([3,'handleScroll'])
Z([3,'tabs-scroll-view'])
Z([1,true])
Z(z[3])
Z([[7],[3,'newScrollLeft']])
Z([3,'true'])
Z([1,false])
Z(z[7])
Z([3,'tabs-wrap'])
Z([3,'tab'])
Z([[7],[3,'tabList']])
Z([3,'tabId'])
Z([[2,'>'],[[6],[[7],[3,'tabList']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'lxTabView'])
Z([[7],[3,'index']])
Z(z[3])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'tab']],[3,'tabId']],[1,'--']],[[6],[[7],[3,'tab']],[3,'tabName']]])
Z([3,'handleTap'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]],[1,'tab-active tab'],[1,'tab']])
Z([[6],[[7],[3,'tab']],[3,'tabId']])
Z(z[16])
Z([[6],[[7],[3,'tab']],[3,'tabName']])
Z([[2,'+'],[[2,'+'],[[7],[3,'prefix']],[1,'-']],[[7],[3,'index']]])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabId']],[1,1999]])
Z([3,'tab-icon'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/travelcube/fb45c979385308c7498827e0ff06dbf61206.png'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'tab']],[3,'tabId']],[1,1999]],[1,'tab-1999'],[1,'']])
Z([a,[[6],[[7],[3,'tab']],[3,'tabName']]])
Z([[6],[[6],[[7],[3,'tabList']],[[7],[3,'currentIndex']]],[3,'secondGrabTabs']])
Z([3,'secondTabClick'])
Z([3,'setNavBarHeight'])
Z([[7],[3,'currentSecondIndex']])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_61=true;
var x=['./shangou/components/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_61_1()
var oZTB=_n('view')
_rz(z,oZTB,'class',0,e,s,gg)
var c2TB=_mz(z,'scroll-view',['bindscroll',1,'class',1,'enableFlex',2,'enhanced',3,'scrollLeft',4,'scrollX',5,'showScrollbar',6,'throttle',7],[],e,s,gg)
var h3TB=_n('view')
_rz(z,h3TB,'class',9,e,s,gg)
var o4TB=_v()
_(h3TB,o4TB)
var c5TB=function(l7TB,o6TB,a8TB,gg){
var e0TB=_v()
_(a8TB,e0TB)
if(_oz(z,13,l7TB,o6TB,gg)){e0TB.wxVkey=1
var bAUB=_mz(z,'lx-event',['bind:moduleOnShow',15,'data-index',1,'needTrigger',2,'uniqueKey',3],[],l7TB,o6TB,gg)
var oBUB=_mz(z,'view',['bindtap',19,'class',1,'data-code',2,'data-index',3,'data-name',4,'id',5],[],l7TB,o6TB,gg)
var xCUB=_v()
_(oBUB,xCUB)
if(_oz(z,25,l7TB,o6TB,gg)){xCUB.wxVkey=1
var oDUB=_mz(z,'image',['class',26,'mode',1,'src',2],[],l7TB,o6TB,gg)
_(xCUB,oDUB)
}
var fEUB=_n('view')
_rz(z,fEUB,'class',29,l7TB,o6TB,gg)
var cFUB=_oz(z,30,l7TB,o6TB,gg)
_(fEUB,cFUB)
_(oBUB,fEUB)
xCUB.wxXCkey=1
xCUB.wxXCkey=3
_(bAUB,oBUB)
_(e0TB,bAUB)
}
e0TB.wxXCkey=1
e0TB.wxXCkey=3
return a8TB
}
o4TB.wxXCkey=4
_2z(z,11,c5TB,e,s,gg,o4TB,'tab','index','tabId')
_(c2TB,h3TB)
_(oZTB,c2TB)
var f1TB=_v()
_(oZTB,f1TB)
if(_oz(z,31,e,s,gg)){f1TB.wxVkey=1
var hGUB=_mz(z,'second-tabs',['bind:secondTabClick',32,'bind:setNavBarHeight',1,'currentIndex',2,'tabList',3],[],e,s,gg)
_(f1TB,hGUB)
}
f1TB.wxXCkey=1
f1TB.wxXCkey=3
_(r,oZTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/tabs/index.wxml'] = [$gwx56_XC_61, './shangou/components/tabs/index.wxml'];else __wxAppCode__['shangou/components/tabs/index.wxml'] = $gwx56_XC_61( './shangou/components/tabs/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/components/tabs/index.wxss'] = setCssToHead([".",[1],"tabs{border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";flex-shrink:0;padding-bottom:",[0,20],";position:relative}\n.",[1],"tabs-wrap{flex-flow:row nowrap;padding-left:",[0,22],"}\n.",[1],"tab,.",[1],"tabs-wrap{align-items:center;box-sizing:border-box;display:flex}\n.",[1],"tab{background:#fff;border:",[0,1]," solid #fff4a1;color:#858687;flex-direction:row;flex-shrink:0;height:",[0,56],";margin-right:",[0,24],";padding:0 ",[0,20],";position:relative}\n.",[1],"tab,.",[1],"tab-active{border-radius:",[0,28],";font-size:",[0,28],";white-space:nowrap}\n.",[1],"tab-active{background:#fff398;color:#222426;font-weight:600;line-height:",[0,56],";text-align:center}\n.",[1],"tab-icon{height:",[0,28],";margin-right:",[0,4],";width:",[0,28],"}\n.",[1],"tab-1999{background:linear-gradient(90deg,#ff51ab,#ff003d 50%,#ffb300);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:600}\n",],undefined,{path:"./shangou/components/tabs/index.wxss"});
}