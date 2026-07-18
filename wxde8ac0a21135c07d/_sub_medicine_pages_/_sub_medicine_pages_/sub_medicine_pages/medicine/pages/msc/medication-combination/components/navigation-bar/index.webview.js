$gwx63_XC_164=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_164 || [];
function gz$gwx63_XC_164_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_164_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_164_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_164_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigation'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],[3,'rpx;margin-top:'],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'left-stack'])
Z([3,'onHandleClickBack'])
Z([3,'left-stack-image'])
Z([3,'https://p0.meituan.net/travelcube/d517772c63004b1952c6e67be3955888294.png'])
Z([3,'title-stack'])
Z([3,'index'])
Z([[7],[3,'tabList']])
Z([[7],[3,'index']])
Z([3,'onHandleClickTab'])
Z([3,'title-stack-container'])
Z(z[9])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'tabList']],[3,'length']],[1,1]],[[6],[[7],[3,'item']],[3,'isSelected']]])
Z([3,'tab-indicator'])
Z([a,[3,'z-index: '],[[7],[3,'indicatorZIndex']]])
Z([3,'title-stack-text'])
Z([a,[[6],[[7],[3,'item']],[3,'tabName']]])
Z([3,'right-stack'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_164_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_164_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_164=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_164=true;
var x=['./sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_164_1()
var lIGD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aJGD=_n('view')
_rz(z,aJGD,'class',2,e,s,gg)
var tKGD=_mz(z,'image',['catchtap',3,'class',1,'src',2],[],e,s,gg)
_(aJGD,tKGD)
_(lIGD,aJGD)
var eLGD=_n('view')
_rz(z,eLGD,'class',6,e,s,gg)
var bMGD=_v()
_(eLGD,bMGD)
var oNGD=function(oPGD,xOGD,fQGD,gg){
var hSGD=_mz(z,'view',['bind:tap',10,'class',1,'data-index',2],[],oPGD,xOGD,gg)
var oTGD=_v()
_(hSGD,oTGD)
if(_oz(z,13,oPGD,xOGD,gg)){oTGD.wxVkey=1
var cUGD=_mz(z,'view',['class',14,'style',1],[],oPGD,xOGD,gg)
_(oTGD,cUGD)
}
var oVGD=_n('text')
_rz(z,oVGD,'class',16,oPGD,xOGD,gg)
var lWGD=_oz(z,17,oPGD,xOGD,gg)
_(oVGD,lWGD)
_(hSGD,oVGD)
oTGD.wxXCkey=1
_(fQGD,hSGD)
return fQGD
}
bMGD.wxXCkey=2
_2z(z,8,oNGD,e,s,gg,bMGD,'item','index','{{index}}')
_(lIGD,eLGD)
var aXGD=_n('view')
_rz(z,aXGD,'class',18,e,s,gg)
_(lIGD,aXGD)
_(r,lIGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_164";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_164();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxml'] = [$gwx63_XC_164, './sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxml'] = $gwx63_XC_164( './sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxss'] = setCssToHead([".",[1],"navigation{font-weight:500;position:relative;width:100%}\n.",[1],"menu-button,.",[1],"navigation{align-items:center;display:flex}\n.",[1],"menu-button{color:#575859;font-size:",[0,48],";justify-content:center;margin-right:",[0,32],"}\n.",[1],"left-stack-image{height:",[0,50],";margin-top:",[0,0],";width:",[0,50],"}\n.",[1],"container-holder{display:flex;flex-direction:column;z-index:1000}\n.",[1],"nav-back{align-self:center;line-height:",[0,88],";margin-left:",[0,24],";margin-right:0}\n.",[1],"menu-button:last-child{margin-right:",[0,24],"}\n.",[1],"content{align-items:stretch;display:flex;flex-direction:row;height:",[0,88],";justify-content:center}\n.",[1],"left-stack{height:",[0,50],";margin-left:",[0,24],";margin-right:0;width:",[0,50],";z-index:1000}\n.",[1],"title-stack{flex:1;justify-content:center}\n.",[1],"right-stack,.",[1],"title-stack{display:flex;flex-direction:row}\n.",[1],"right-stack{align-items:stretch;justify-content:flex-end;margin-right:",[0,24],";width:",[0,50],"}\n.",[1],"title-stack-container{align-items:center;color:#222426;display:flex;flex-direction:row;flex-shrink:0;font-size:",[0,36],";justify-content:center;position:relative}\n.",[1],"navbar-wrap-placeholder{pointer-events:none;width:100%}\n.",[1],"title-stack-text{font-size:",[0,36],"}\n.",[1],"tab-indicator{background:#fd0;border-radius:",[0,4],";bottom:",[0,-6],";display:flex;height:",[0,8],";left:50%;position:absolute;transform:translate(-50%,0);width:",[0,52],"}\n",],undefined,{path:"./sub_medicine_pages/medicine/pages/msc/medication-combination/components/navigation-bar/index.wxss"});
}