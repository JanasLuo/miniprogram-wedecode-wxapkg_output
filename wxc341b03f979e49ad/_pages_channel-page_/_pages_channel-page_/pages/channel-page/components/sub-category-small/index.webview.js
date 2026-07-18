$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'subCategory']],[[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]]])
Z([a,[3,'sub-navigation-wrap '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-wrap-sticky'],[1,'']]])
Z([a,[3,'sub-navigation '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-sticky'],[1,'']]])
Z([1,true])
Z([a,[3,'cate-item-'],[[7],[3,'needScrollIndex']]])
Z([3,'center'])
Z([[7],[3,'isSticky']])
Z([[2,'?:'],[[7],[3,'isSticky']],[1,'white-space: nowrap; height:72rpx'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'*'],[[7],[3,'rows']],[1,72]]],[1,'rpx;']]])
Z([a,[3,'sub-nav-row '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-sticky-row'],[1,'']]])
Z([[7],[3,'subCategory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
Z([3,'onFilterTap'])
Z([3,'sub-nav-filter-item'])
Z([[7],[3,'index']])
Z([a,z[4][1],z[14]])
Z([a,[3,'--border-color: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedBorderColor']],[[7],[3,'bgColor']]],[3,'; background: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedBgColor']],[[7],[3,'bgColor']]],[3,';']])
Z([3,'sub-nav-filter-icon'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([a,[3,'sub-nav-filter-text '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[1,'sub-nav-selected-text'],[1,'']]])
Z([a,[3,'color: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedTextColor']],[[7],[3,'textColor']]],z[16][5]])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/channel-page/components/sub-category-small/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',1,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',2,e,s,gg)
var tQD=_mz(z,'scroll-view',['enableFlex',3,'scrollIntoView',1,'scrollIntoViewAlignment',2,'scrollX',3,'style',4],[],e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',8,e,s,gg)
var bSD=_v()
_(eRD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
if(_oz(z,11,oVD,xUD,gg)){hYD.wxVkey=1
var oZD=_mz(z,'view',['bindtap',12,'class',1,'data-index',2,'id',3,'style',4],[],oVD,xUD,gg)
var c1D=_mz(z,'image',['class',17,'src',1],[],oVD,xUD,gg)
_(oZD,c1D)
var o2D=_mz(z,'text',['class',19,'style',1],[],oVD,xUD,gg)
var l3D=_oz(z,21,oVD,xUD,gg)
_(o2D,l3D)
_(oZD,o2D)
_(hYD,oZD)
}
hYD.wxXCkey=1
return fWD
}
bSD.wxXCkey=2
_2z(z,9,oTD,e,s,gg,bSD,'item','index','index')
_(tQD,eRD)
_(aPD,tQD)
_(lOD,aPD)
_(oND,lOD)
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = [$gwx2_XC_1, './pages/channel-page/components/sub-category-small/index.wxml'];else __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = $gwx2_XC_1( './pages/channel-page/components/sub-category-small/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/channel-page/components/sub-category-small/index.wxss'] = setCssToHead([".",[1],"sub-navigation-wrap{padding-bottom:",[0,12],";padding-top:",[0,16],"}\n.",[1],"sub-nav-wrap-sticky{padding:0}\n.",[1],"sub-navigation{background:#fff;border-radius:",[0,24],";height:auto;margin-left:",[0,24],";overflow:hidden;padding:",[0,10],";width:",[0,702],"}\n.",[1],"sub-nav-row{display:flex;flex-wrap:wrap}\n.",[1],"sub-nav-sticky{border-radius:0;margin:0;padding:0;width:auto}\n.",[1],"sub-nav-sticky-row{display:inline-block;white-space:nowrap}\n.",[1],"sub-nav-filter-item{align-items:center;background:#f9f9fa;border-radius:",[0,28],";display:inline-flex;height:",[0,56],";justify-content:center;margin:",[0,8],";overflow:hidden;padding:0 ",[0,8],";position:relative;text-overflow:ellipsis;white-space:nowrap;width:",[0,155],"}\n.",[1],"sub-nav-filter-item::after{border:1px solid var(--border-color);border-radius:",[0,56],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"sub-nav-sticky-filter-item{flex:0 0 ",[0,155],";flex-grow:1;width:",[0,155],"}\n.",[1],"sub-nav-filter-icon{flex-shrink:0;height:",[0,36],";margin-right:",[0,4],";width:",[0,36],"}\n.",[1],"sub-nav-filter-text{color:#575859;font-family:PingFangSC-Regular;font-size:",[0,24],";height:28px;line-height:",[0,32],";line-height:28px;overflow:hidden;white-space:normal;word-break:break-all}\n.",[1],"sub-nav-selected-text{font-weight:700}\n",],undefined,{path:"./pages/channel-page/components/sub-category-small/index.wxss"});
}