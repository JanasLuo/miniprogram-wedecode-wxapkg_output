$gwx30_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_17 || [];
function gz$gwx30_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-navbar custom-class'])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']],[3,';background:'],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'status-bar status-bar-class'])
Z([a,[3,'height:'],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'content-bar content-bar-class'])
Z([a,z[3][1],[[7],[3,'contentBarHeight']],z[3][3]])
Z([3,'icon-bar icon-bar-class'])
Z([a,[3,'width:'],[[7],[3,'iconBarWidth']],z[3][3]])
Z([[7],[3,'useSlotIconBox']])
Z([3,'icon'])
Z([a,[[2,'?:'],[[7],[3,'useMenuIconBox']],[1,'left-menu-btn'],[1,'icons']],[3,' bg-'],[[2,'?:'],[[2,'==='],[[7],[3,'iconColor']],[1,'white']],[1,'black'],[1,'white']]])
Z([[2,'?:'],[[7],[3,'useMenuIconBox']],[[7],[3,'leftMenuBtnStyle']],[[2,'+'],[[2,'+'],[1,'padding-left:'],[[6],[[7],[3,'menuBtnRect']],[3,'rightGap']]],[1,'px;']]])
Z([[7],[3,'icons']])
Z([3,'index'])
Z([3,'onTapMenuIcon'])
Z([a,[3,'menu-icon icon-'],[[6],[[7],[3,'item']],[3,'name']],[3,' '],[[6],[[7],[3,'item']],[3,'name']],[3,'-first']])
Z([[7],[3,'index']])
Z([a,[3,'icon-pic '],z[15][2]])
Z([[6],[[7],[3,'item']],[3,'src']])
Z([a,z[7][1],[[6],[[7],[3,'item']],[3,'width']],[3,'px;height:'],[[6],[[7],[3,'item']],[3,'height']],z[3][3]])
Z([3,'title-bar title-bar-class'])
Z([a,z[7][1],[[7],[3,'titleBarWidth']],[3,'px;margin:0 '],[[6],[[7],[3,'menuBtnRect']],[3,'rightGap']],[3,'px;color:'],[[7],[3,'titleColor']],z[1][5]])
Z([[7],[3,'useTitleSlot']])
Z([3,'title'])
Z(z[23])
Z([a,[[7],[3,'titleText']]])
Z([3,'right-menu-placeholder right-menu-bar-class'])
Z([a,z[7][1],[[7],[3,'rightMenuBarWidth']],z[3][3]])
Z([[2,'!'],[[2,'!'],[[7],[3,'insertPlaceholder']]]])
Z([3,'custom-navbar-placeholder'])
Z([a,z[3][1],[[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'contentBarHeight']]],z[3][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_17=true;
var x=['./pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_17_1()
var lAK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aBK=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
_(lAK,aBK)
var tCK=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var eDK=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var bEK=_v()
_(eDK,bEK)
if(_oz(z,8,e,s,gg)){bEK.wxVkey=1
var oFK=_n('slot')
_rz(z,oFK,'name',9,e,s,gg)
_(bEK,oFK)
}
else{bEK.wxVkey=2
var xGK=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oHK=_v()
_(xGK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_mz(z,'view',['bind:tap',14,'class',1,'data-index',2],[],hKK,cJK,gg)
var lOK=_mz(z,'image',['class',17,'src',1,'style',2],[],hKK,cJK,gg)
_(oNK,lOK)
_(oLK,oNK)
return oLK
}
oHK.wxXCkey=2
_2z(z,12,fIK,e,s,gg,oHK,'item','index','index')
_(bEK,xGK)
}
bEK.wxXCkey=1
_(tCK,eDK)
var aPK=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,22,e,s,gg)){tQK.wxVkey=1
var eRK=_n('slot')
_rz(z,eRK,'name',23,e,s,gg)
_(tQK,eRK)
}
else{tQK.wxVkey=2
var bSK=_n('view')
_rz(z,bSK,'class',24,e,s,gg)
var oTK=_oz(z,25,e,s,gg)
_(bSK,oTK)
_(tQK,bSK)
}
tQK.wxXCkey=1
_(tCK,aPK)
var xUK=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
_(tCK,xUK)
_(lAK,tCK)
_(r,lAK)
var o0J=_v()
_(r,o0J)
if(_oz(z,28,e,s,gg)){o0J.wxVkey=1
var oVK=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
_(o0J,oVK)
}
o0J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxml'] = [$gwx30_XC_17, './pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxml'] = $gwx30_XC_17( './pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxss'] = setCssToHead([".",[1],"custom-navbar{left:0;position:fixed;top:0;width:100%}\n.",[1],"status-bar{width:100%}\n.",[1],"content-bar,.",[1],"icon-bar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;overflow:hidden;-webkit-user-select:none;user-select:none}\n.",[1],"icon-bar{-webkit-flex:0 0 auto;flex:0 0 auto;height:100%;min-width:24px;width:auto}\n.",[1],"icon-bar .",[1],"icons{box-sizing:border-box;-webkit-justify-content:flex-start;justify-content:flex-start;overflow:hidden;width:100%}\n.",[1],"icon-bar .",[1],"icons,.",[1],"icon-bar .",[1],"icons .",[1],"menu-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%}\n.",[1],"icon-bar .",[1],"icons .",[1],"menu-icon{-webkit-justify-content:center;justify-content:center;margin-left:10px;width:24px}\n.",[1],"icon-bar .",[1],"icons .",[1],"menu-icon:first-child{margin-left:0}\n.",[1],"icon-bar .",[1],"icons .",[1],"menu-icon.",[1],"back-first{margin-left:3px}\n.",[1],"icon-bar .",[1],"icons .",[1],"menu-icon.",[1],"home-first{margin-left:9px}\n.",[1],"icon-bar .",[1],"icons .",[1],"icon-pic{display:block}\n.",[1],"left-menu-btn{--border-radius:0px;-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;-webkit-user-select:none;user-select:none}\n.",[1],"left-menu-btn.",[1],"bg-white::before{background-color:hsla(0,0%,100%,.6);border-color:hsla(0,0%,59%,.2)}\n.",[1],"left-menu-btn.",[1],"bg-white::after{border-left-color:rgba(0,0,0,.2)}\n.",[1],"left-menu-btn.",[1],"bg-black::before{background-color:rgba(0,0,0,.15);border-color:hsla(0,0%,100%,.25)}\n.",[1],"left-menu-btn.",[1],"bg-black::after{border-left-color:hsla(0,0%,100%,.25)}\n.",[1],"left-menu-btn::before{border:1px solid transparent;border-radius:var(--border-radius);height:200%;left:0;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%;z-index:1}\n.",[1],"left-menu-btn::after,.",[1],"left-menu-btn::before{box-sizing:border-box;content:\x22\x22;display:block;pointer-events:none;position:absolute}\n.",[1],"left-menu-btn::after{border-left:1px solid transparent;height:18px;left:50%;top:50%;-webkit-transform:translate(-50%,-50%) scale(.5,1);transform:translate(-50%,-50%) scale(.5,1);width:0;z-index:2}\n.",[1],"left-menu-btn .",[1],"menu-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:0 0 50%;flex:0 0 50%;height:100%;-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;width:50%;z-index:3}\n.",[1],"left-menu-btn .",[1],"menu-icon:first-child{border-bottom-left-radius:var(--border-radius);border-top-left-radius:var(--border-radius)}\n.",[1],"left-menu-btn .",[1],"menu-icon:last-child{border-bottom-right-radius:var(--border-radius);border-top-right-radius:var(--border-radius)}\n.",[1],"left-menu-btn .",[1],"menu-icon .",[1],"icon-pic.",[1],"back{height:24px;width:12px}\n.",[1],"left-menu-btn .",[1],"menu-icon .",[1],"icon-pic.",[1],"home{height:24px;width:24px}\n.",[1],"title-bar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:0 0 auto;flex:0 0 auto;height:100%;-webkit-justify-content:center;justify-content:center;position:relative}\n.",[1],"title-bar .",[1],"title{font-size:",[0,34],";font-weight:700;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"right-menu-placeholder{-webkit-flex:0 0 auto;flex:0 0 auto;height:100%;justify-self:flex-end;position:relative}\n.",[1],"custom-navbar-placeholder{background:transparent;pointer-events:none;position:relative;-webkit-user-select:none;user-select:none;width:100%}\n",],undefined,{path:"./pages/async-packages/common-comps/components/custom-navbar/custom-navbar.wxss"});
}