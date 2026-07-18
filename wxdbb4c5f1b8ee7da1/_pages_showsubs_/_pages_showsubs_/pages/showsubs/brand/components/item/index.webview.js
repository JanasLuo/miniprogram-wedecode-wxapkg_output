$gwx14_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_16 || [];
function gz$gwx14_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-item-con'])
Z([[2,'&&'],[[6],[[7],[3,'groupInfo']],[3,'relateProjectVO']],[[2,'>='],[[6],[[6],[[7],[3,'groupInfo']],[3,'relateProjectVO']],[3,'length']],[1,4]]])
Z([3,'posterCon'])
Z([[7],[3,'relateProjectFormateList']])
Z([3,'performanceId'])
Z([3,'posterItem'])
Z([[6],[[7],[3,'item']],[3,'posterUrl']])
Z([3,'poster'])
Z([[6],[[6],[[7],[3,'relateProjectFormateList']],[[2,'-'],[[6],[[7],[3,'relateProjectFormateList']],[3,'length']],[1,1]]],[3,'posterUrl']])
Z([3,'rightInfo'])
Z([3,'top'])
Z([3,'itemTitle'])
Z([a,[[6],[[7],[3,'groupInfo']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'groupInfo']],[3,'labels']],[[6],[[6],[[7],[3,'groupInfo']],[3,'labels']],[3,'length']]])
Z([3,'tipCon'])
Z([3,'tip'])
Z([[6],[[7],[3,'groupInfo']],[3,'labels']])
Z([3,'key'])
Z([3,'tipText'])
Z([a,[[6],[[7],[3,'tip']],[3,'title']]])
Z([3,'splitLine'])
Z([3,'bottom'])
Z([3,'btnLeft'])
Z([3,'btnTop'])
Z([3,'salePrice'])
Z([3,'￥'])
Z([a,[[6],[[7],[3,'groupInfo']],[3,'sellPrice']]])
Z([[2,'!=='],[[6],[[7],[3,'groupInfo']],[3,'sellPrice']],[[6],[[7],[3,'groupInfo']],[3,'storePrice']]])
Z([3,'originPrice'])
Z([a,z[25],[[6],[[7],[3,'groupInfo']],[3,'storePrice']]])
Z(z[27])
Z([3,'discount'])
Z([a,[[6],[[7],[3,'groupInfo']],[3,'discValue']],[3,'折']])
Z([[6],[[7],[3,'groupInfo']],[3,'sellNumShowText']])
Z([3,'btnBottom'])
Z([3,'upicon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1715931475311-upicon.png'])
Z([3,'saledTetx'])
Z([a,[[2,'+'],[1,'已售'],[[6],[[7],[3,'groupInfo']],[3,'sellNumShowText']]],[3,'份']])
Z([3,'handleClick'])
Z([a,[3,'btnRight '],[[2,'?:'],[[7],[3,'isStartSale']],[1,''],[1,'gray']]])
Z([[7],[3,'isStartSale']])
Z([3,'countdown'])
Z([a,[3,'buynow '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'timeIsEnd']]],[[7],[3,'countTimeStr']]],[1,'marginB'],[1,'']]])
Z([3,'https://obj.pipi.cn/festatic/common/media/1715934708899-buynow.png'])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([3,'time'])
Z([a,[[7],[3,'countTimeStr']]])
Z([3,'preBuy'])
Z([3,'date'])
Z([a,[[7],[3,'tipInfoDate']]])
Z(z[46])
Z([a,[[7],[3,'tipInfoTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_16=true;
var x=['./pages/showsubs/brand/components/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_16_1()
var oJT=_n('view')
_rz(z,oJT,'class',0,e,s,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,1,e,s,gg)){cKT.wxVkey=1
var oLT=_n('view')
_rz(z,oLT,'class',2,e,s,gg)
var lMT=_v()
_(oLT,lMT)
var aNT=function(ePT,tOT,bQT,gg){
var xST=_mz(z,'image',['class',5,'src',1],[],ePT,tOT,gg)
_(bQT,xST)
return bQT
}
lMT.wxXCkey=2
_2z(z,3,aNT,e,s,gg,lMT,'item','index','performanceId')
_(cKT,oLT)
}
else{cKT.wxVkey=2
var oTT=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(cKT,oTT)
}
var fUT=_n('view')
_rz(z,fUT,'class',9,e,s,gg)
var cVT=_n('view')
_rz(z,cVT,'class',10,e,s,gg)
var oXT=_n('view')
_rz(z,oXT,'class',11,e,s,gg)
var cYT=_oz(z,12,e,s,gg)
_(oXT,cYT)
_(cVT,oXT)
var hWT=_v()
_(cVT,hWT)
if(_oz(z,13,e,s,gg)){hWT.wxVkey=1
var oZT=_n('view')
_rz(z,oZT,'class',14,e,s,gg)
var l1T=_v()
_(oZT,l1T)
var a2T=function(e4T,t3T,b5T,gg){
var x7T=_n('text')
_rz(z,x7T,'class',18,e4T,t3T,gg)
var o8T=_oz(z,19,e4T,t3T,gg)
_(x7T,o8T)
var f9T=_n('text')
_rz(z,f9T,'class',20,e4T,t3T,gg)
_(x7T,f9T)
_(b5T,x7T)
return b5T
}
l1T.wxXCkey=2
_2z(z,16,a2T,e,s,gg,l1T,'tip','index','key')
_(hWT,oZT)
}
hWT.wxXCkey=1
_(fUT,cVT)
var c0T=_n('view')
_rz(z,c0T,'class',21,e,s,gg)
var hAU=_n('view')
_rz(z,hAU,'class',22,e,s,gg)
var cCU=_n('view')
_rz(z,cCU,'class',23,e,s,gg)
var aFU=_n('view')
_rz(z,aFU,'class',24,e,s,gg)
var tGU=_n('text')
var eHU=_oz(z,25,e,s,gg)
_(tGU,eHU)
_(aFU,tGU)
var bIU=_oz(z,26,e,s,gg)
_(aFU,bIU)
_(cCU,aFU)
var oDU=_v()
_(cCU,oDU)
if(_oz(z,27,e,s,gg)){oDU.wxVkey=1
var oJU=_n('view')
_rz(z,oJU,'class',28,e,s,gg)
var xKU=_oz(z,29,e,s,gg)
_(oJU,xKU)
_(oDU,oJU)
}
var lEU=_v()
_(cCU,lEU)
if(_oz(z,30,e,s,gg)){lEU.wxVkey=1
var oLU=_n('view')
_rz(z,oLU,'class',31,e,s,gg)
var fMU=_oz(z,32,e,s,gg)
_(oLU,fMU)
_(lEU,oLU)
}
oDU.wxXCkey=1
lEU.wxXCkey=1
_(hAU,cCU)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,33,e,s,gg)){oBU.wxVkey=1
var cNU=_n('view')
_rz(z,cNU,'class',34,e,s,gg)
var hOU=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(cNU,hOU)
var oPU=_n('text')
_rz(z,oPU,'class',37,e,s,gg)
var cQU=_oz(z,38,e,s,gg)
_(oPU,cQU)
_(cNU,oPU)
_(oBU,cNU)
}
oBU.wxXCkey=1
_(c0T,hAU)
var oRU=_mz(z,'view',['bind:tap',39,'class',1],[],e,s,gg)
var lSU=_v()
_(oRU,lSU)
if(_oz(z,41,e,s,gg)){lSU.wxVkey=1
var aTU=_n('view')
_rz(z,aTU,'class',42,e,s,gg)
var eVU=_mz(z,'image',['class',43,'src',1],[],e,s,gg)
_(aTU,eVU)
var tUU=_v()
_(aTU,tUU)
if(_oz(z,45,e,s,gg)){tUU.wxVkey=1
var bWU=_n('text')
_rz(z,bWU,'class',46,e,s,gg)
var oXU=_oz(z,47,e,s,gg)
_(bWU,oXU)
_(tUU,bWU)
}
tUU.wxXCkey=1
_(lSU,aTU)
}
else{lSU.wxVkey=2
var xYU=_n('view')
_rz(z,xYU,'class',48,e,s,gg)
var oZU=_n('text')
_rz(z,oZU,'class',49,e,s,gg)
var f1U=_oz(z,50,e,s,gg)
_(oZU,f1U)
_(xYU,oZU)
var c2U=_n('text')
_rz(z,c2U,'class',51,e,s,gg)
var h3U=_oz(z,52,e,s,gg)
_(c2U,h3U)
_(xYU,c2U)
_(lSU,xYU)
}
lSU.wxXCkey=1
_(c0T,oRU)
_(fUT,c0T)
_(oJT,fUT)
cKT.wxXCkey=1
_(r,oJT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/brand/components/item/index.wxml'] = [$gwx14_XC_16, './pages/showsubs/brand/components/item/index.wxml'];else __wxAppCode__['pages/showsubs/brand/components/item/index.wxml'] = $gwx14_XC_16( './pages/showsubs/brand/components/item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/brand/components/item/index.wxss'] = setCssToHead(["@font-face{font-family:DINPro-Bold;src:url(https://obj.pipi.cn/festatic/common/media/1653383937212-DINPro-Bold.OTF)}\n@font-face{font-family:DIN-Medium;src:url(https://obj.pipi.cn/festatic/common/media/1646795287453-DIN-Medium.otf)}\n.",[1],"group-item-con{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,16],";-webkit-justify-content:space-between;justify-content:space-between;margin:0 0 ",[0,20],"}\n.",[1],"group-item-con,.",[1],"group-item-con .",[1],"posterCon{display:-webkit-flex;display:flex;height:",[0,200],"}\n.",[1],"group-item-con .",[1],"posterCon{border-radius:",[0,8],";-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-right:",[0,16],";overflow:hidden;width:",[0,144],"}\n.",[1],"group-item-con .",[1],"posterCon .",[1],"posterItem{height:50%;width:50%}\n.",[1],"group-item-con wx-image.",[1],"poster{border:",[0,1]," solid #dcdcdc;border-radius:",[0,8],";box-sizing:border-box;height:",[0,200],";margin-right:",[0,16],";width:",[0,144],"}\n.",[1],"group-item-con .",[1],"rightInfo{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:",[0,200],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top{width:100%}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top .",[1],"itemTitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:700;line-height:",[0,38],";margin-bottom:",[0,2],";overflow:hidden;text-align:left;text-overflow:ellipsis}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top .",[1],"tipCon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top .",[1],"tipCon .",[1],"tipText{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#666;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;-webkit-justify-content:space-between;justify-content:space-between;padding-right:",[0,8],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top .",[1],"tipCon .",[1],"tipText:last-child .",[1],"splitLine{display:none}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"top .",[1],"tipCon .",[1],"tipText .",[1],"splitLine{background:#ccc;display:inline-block;height:",[0,18],";margin-left:",[0,8],";width:",[0,1],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom{-webkit-align-items:center;align-items:center;background:#ffefef;border-radius:",[0,200],";display:-webkit-flex;display:flex;height:",[0,76],";overflow:hidden;width:100%}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;padding-left:",[0,28],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnTop{-webkit-align-items:flex-end;align-items:flex-end;box-sizing:border-box;display:-webkit-flex;display:flex}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnTop .",[1],"salePrice{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,36],";line-height:",[0,32],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnTop .",[1],"salePrice wx-text{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,24],";font-style:normal;line-height:",[0,24],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnTop .",[1],"originPrice{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnTop .",[1],"discount{-webkit-align-items:center;align-items:center;border:",[0,1]," solid rgba(240,61,55,.5);border-radius:",[0,6],";box-sizing:border-box;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";-webkit-justify-content:center;justify-content:center;margin-left:",[0,8],";padding:",[0,0]," ",[0,8],";text-align:left}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnBottom{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;margin-top:",[0,2],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnBottom .",[1],"upicon{height:",[0,18],";width:",[0,18],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnLeft .",[1],"btnBottom .",[1],"saledTetx{color:#f03d37;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;text-align:left}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight{-webkit-align-items:center;align-items:center;background:url(https://obj.pipi.cn/festatic/common/media/1715861643380-btnbg.png)no-repeat 50%;background-size:100% 100%;box-sizing:border-box;display:-webkit-flex;display:flex;height:100%;overflow:hidden;padding-left:",[0,50],";position:relative;width:",[0,190],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight.",[1],"gray{opacity:.5}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"countdown{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:",[0,120],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"countdown .",[1],"buynow{height:",[0,26],";width:",[0,60],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"countdown .",[1],"buynow.",[1],"marginB{margin-bottom:",[0,6],"}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"countdown .",[1],"time{color:hsla(0,0%,100%,.8);font-family:DIN-Medium;font-size:",[0,20],";font-weight:500;line-height:",[0,20],";text-align:left;white-space:nowrap}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"preBuy{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"preBuy .",[1],"date,.",[1],"group-item-con .",[1],"rightInfo .",[1],"bottom .",[1],"btnRight .",[1],"preBuy .",[1],"time{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,28],";-webkit-justify-content:center;justify-content:center;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/showsubs/brand/components/item/index.wxss:1:2946)",{path:"./pages/showsubs/brand/components/item/index.wxss"});
}