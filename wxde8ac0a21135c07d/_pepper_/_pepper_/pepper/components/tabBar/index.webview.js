$gwx46_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_36 || [];
function gz$gwx46_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-bar'])
Z([a,[[2,'?:'],[[7],[3,'bgColor']],[[2,'+'],[[2,'+'],[1,'background:'],[[7],[3,'bgColor']]],[1,';']],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'fixedPosition']],[[2,'+'],[[2,'+'],[1,'position:fixed;top:'],[[7],[3,'fixedPositionY']]],[1,'px;z-index:20;']],[1,'']]])
Z([3,'tab-bar-scroll'])
Z([[7],[3,'_scrollTop']])
Z([[7],[3,'fitPosition']])
Z([1,false])
Z([3,'tab-bar-content'])
Z([3,'content'])
Z([a,[3,'padding-left: '],[[7],[3,'paddingLeft']],[3,'rpx; justify-content:'],[[7],[3,'justifyContent']]])
Z([3,'tabIndex'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'onClick'])
Z([a,[3,'tab-bar-item '],[[2,'?:'],[[7],[3,'isWhite']],[1,'is-white'],[1,'']],z[1][2],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]],[1,'active'],[1,'']]])
Z([[7],[3,'tabIndex']])
Z([a,[3,'font-size: '],[[7],[3,'titleSize']],[3,'rpx; line-height: '],[[7],[3,'titleLineHeight']],[3,'rpx; margin-right:'],[[2,'?:'],[[7],[3,'showSpace']],[1,60],[1,0]],[3,'rpx']])
Z([3,'tab-item-box'])
Z([3,'onActived'])
Z(z[14])
Z([3,'tab-item-title'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'icon']],[[6],[[7],[3,'item']],[3,'selectedIcon']]])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]],[[6],[[7],[3,'item']],[3,'selectedIcon']],[[6],[[7],[3,'item']],[3,'icon']]])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,' ']])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]])
Z([[2,'?:'],[[7],[3,'isWhite']],[1,'tab-line-white'],[1,'tab-line']])
Z([3,'tabLine'])
Z([[6],[[7],[3,'item']],[3,'count']])
Z([3,'tab-count'])
Z([a,[3,'('],[[6],[[7],[3,'item']],[3,'count']],[3,')']])
Z([[7],[3,'showSpace']])
Z([3,'space-view'])
Z([3,'tab-mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_36=true;
var x=['./pepper/components/tabBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_36_1()
var fADB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cBDB=_mz(z,'scroll-view',['enhanced',-1,'scrollWithAnimation',-1,'class',2,'scrollLeft',1,'scrollX',2,'showScrollbar',3],[],e,s,gg)
var hCDB=_mz(z,'view',['class',6,'id',1,'style',2],[],e,s,gg)
var cEDB=_v()
_(hCDB,cEDB)
var oFDB=function(aHDB,lGDB,tIDB,gg){
var bKDB=_mz(z,'view',['bindtap',12,'class',1,'data-index',2,'style',3],[],aHDB,lGDB,gg)
var xMDB=_n('view')
_rz(z,xMDB,'class',16,aHDB,lGDB,gg)
var fODB=_mz(z,'mp-dom-exposure',['bindonActived',17,'data-index',1],[],aHDB,lGDB,gg)
var cPDB=_n('view')
_rz(z,cPDB,'class',19,aHDB,lGDB,gg)
var hQDB=_v()
_(cPDB,hQDB)
if(_oz(z,20,aHDB,lGDB,gg)){hQDB.wxVkey=1
var oRDB=_mz(z,'image',['class',21,'src',1],[],aHDB,lGDB,gg)
_(hQDB,oRDB)
}
var cSDB=_oz(z,23,aHDB,lGDB,gg)
_(cPDB,cSDB)
hQDB.wxXCkey=1
hQDB.wxXCkey=3
_(fODB,cPDB)
_(xMDB,fODB)
var oNDB=_v()
_(xMDB,oNDB)
if(_oz(z,24,aHDB,lGDB,gg)){oNDB.wxVkey=1
var oTDB=_mz(z,'view',['class',25,'id',1],[],aHDB,lGDB,gg)
_(oNDB,oTDB)
}
oNDB.wxXCkey=1
_(bKDB,xMDB)
var oLDB=_v()
_(bKDB,oLDB)
if(_oz(z,27,aHDB,lGDB,gg)){oLDB.wxVkey=1
var lUDB=_n('text')
_rz(z,lUDB,'class',28,aHDB,lGDB,gg)
var aVDB=_oz(z,29,aHDB,lGDB,gg)
_(lUDB,aVDB)
_(oLDB,lUDB)
}
oLDB.wxXCkey=1
_(tIDB,bKDB)
return tIDB
}
cEDB.wxXCkey=4
_2z(z,10,oFDB,e,s,gg,cEDB,'item','tabIndex','index')
var oDDB=_v()
_(hCDB,oDDB)
if(_oz(z,30,e,s,gg)){oDDB.wxVkey=1
var tWDB=_n('view')
_rz(z,tWDB,'class',31,e,s,gg)
_(oDDB,tWDB)
}
oDDB.wxXCkey=1
_(cBDB,hCDB)
_(fADB,cBDB)
var eXDB=_n('view')
_rz(z,eXDB,'class',32,e,s,gg)
_(fADB,eXDB)
_(r,fADB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/tabBar/index.wxml'] = [$gwx46_XC_36, './pepper/components/tabBar/index.wxml'];else __wxAppCode__['pepper/components/tabBar/index.wxml'] = $gwx46_XC_36( './pepper/components/tabBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/components/tabBar/index.wxss'] = setCssToHead([[2,"./pepper/common/commonStyle.wxss"],".",[1],"tab-bar-item{align-items:baseline;box-sizing:border-box;color:#222;display:flex;text-align:center}\n.",[1],"tab-bar-item.",[1],"active{font-weight:700}\n.",[1],"tab-bar-item.",[1],"is-white{color:#fff}\n.",[1],"tab-bar-item:nth-last-child(2){margin-right:0}\n.",[1],"tab-item-box{height:",[0,75],";position:relative;width:100%}\n.",[1],"tab-item-box .",[1],"tab-item-title{align-items:center;display:flex;flex-direction:row}\n.",[1],"tab-item-box .",[1],"tab-item-title .",[1],"tab-icon{height:",[0,40],";margin-right:",[0,6],";width:",[0,40],"}\n.",[1],"tab-count{box-sizing:border-box;color:#222;font-size:",[0,28],";font-weight:400;padding-left:",[0,5],"}\n.",[1],"tab-bar-content{align-items:center;display:flex;flex-direction:row;height:",[0,88],";position:relative;white-space:nowrap;width:100%}\n.",[1],"tab-line{background:url(\x22https://p0.meituan.net/scarlett/1e22f9280a0483b9d779b8871c0d61bb1514.png\x22) 50% top/",[0,38]," ",[0,10]," no-repeat}\n.",[1],"tab-line,.",[1],"tab-line-white{height:",[0,10],";margin:",[0,-16]," auto 0;width:",[0,38],"}\n.",[1],"tab-line-white{background:url(\x22https://p0.meituan.net/travelcube/3741fdf2d3f9fe1142b10e1c9b2c5c93787.png\x22) 50% top/",[0,38]," ",[0,10]," no-repeat}\n.",[1],"tab-bar{position:relative;width:100%}\n.",[1],"tab-mask{height:",[0,88],";pointer-events:none;position:absolute;right:0;top:0;width:",[0,84],"}\n.",[1],"space-view{flex-shrink:0;height:",[0,88],";width:",[0,60],"}\n",],undefined,{path:"./pepper/components/tabBar/index.wxss"});
}