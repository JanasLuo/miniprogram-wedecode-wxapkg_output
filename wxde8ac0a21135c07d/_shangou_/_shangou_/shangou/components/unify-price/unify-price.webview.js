$gwx56_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_69 || [];
function gz$gwx56_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'PriceText'])
Z([a,[3,'color: '],[[7],[3,'color']],[3,';text-decoration: '],[[7],[3,'decoration']],[3,';font-weight: '],[[7],[3,'font_weight']],[3,';font-family: '],[[7],[3,'font_family']],[3,';line-height: normal']])
Z([3,'spanItem'])
Z([[7],[3,'span']])
Z([a,[3,'font-size: '],[[6],[[7],[3,'spanItem']],[3,'size']],[3,'rpx;font-family: '],[[6],[[7],[3,'spanItem']],[3,'font_family']]])
Z([a,[[6],[[7],[3,'spanItem']],[3,'value']]])
Z([3,'PriceView'])
Z([a,[3,'display: flex;align-items: '],[[7],[3,'align']],[3,';white-space:nowrap;overflow:hidden;']])
Z([3,'subView'])
Z([[7],[3,'views']])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'text']])
Z([[10],[[7],[3,'subView']]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'image']])
Z([[6],[[7],[3,'subView']],[3,'url']])
Z([a,[3,'width: '],[[6],[[7],[3,'subView']],[3,'width']],[3,'rpx;height: '],[[6],[[7],[3,'subView']],[3,'height']],[3,'rpx;position: relative; top:'],[[6],[[7],[3,'subView']],[3,'vertical_offset']],[3,'rpx;']])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'space']])
Z([a,[3,'width:'],z[15][2],[3,'rpx;height:'],z[15][4],z[15][7]])
Z([3,'unify-price-root'])
Z([3,'line'])
Z([[6],[[7],[3,'priceData']],[3,'lines']])
Z([[2,'==='],[[6],[[7],[3,'line']],[3,'tag']],[1,'view']])
Z([[10],[[7],[3,'line']]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_69=true;
var x=['./shangou/components/unify-price/unify-price.wxml'];d_[x[0]]={}
d_[x[0]]["PriceText"]=function(e,s,r,gg){
var z=gz$gwx56_XC_69_1()
var b=x[0]+':PriceText'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/unify-price/unify-price.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('text')
_rz(z,oB,'style',1,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('text')
_rz(z,cI,'style',4,cF,fE,gg)
var oJ=_oz(z,5,cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'spanItem','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["PriceView"]=function(e,s,r,gg){
var z=gz$gwx56_XC_69_1()
var b=x[0]+':PriceView'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/unify-price/unify-price.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'style',7,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,10,cF,fE,gg)){cI.wxVkey=1
var aL=_v()
_(cI,aL)
var tM=_oz(z,12,cF,fE,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,11,cF,fE,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,566)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,13,cF,fE,gg)){oJ.wxVkey=1
var oP=_mz(z,'image',['src',14,'style',1],[],cF,fE,gg)
_(oJ,oP)
}
var lK=_v()
_(hG,lK)
if(_oz(z,16,cF,fE,gg)){lK.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'style',17,cF,fE,gg)
_(lK,xQ)
}
cI.wxXCkey=1
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
return hG
}
xC.wxXCkey=4
_2z(z,9,oD,e,s,gg,xC,'subView','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_69_1()
var f5WB=_n('view')
_rz(z,f5WB,'class',18,e,s,gg)
var c6WB=_v()
_(f5WB,c6WB)
var h7WB=function(c9WB,o8WB,o0WB,gg){
var aBXB=_v()
_(o0WB,aBXB)
if(_oz(z,21,c9WB,o8WB,gg)){aBXB.wxVkey=1
var tCXB=_v()
_(aBXB,tCXB)
var eDXB=_oz(z,23,c9WB,o8WB,gg)
var bEXB=_gd(x[0],eDXB,e_,d_)
if(bEXB){
var oFXB=_1z(z,22,c9WB,o8WB,gg) || {}
var cur_globalf=gg.f
tCXB.wxXCkey=3
bEXB(oFXB,oFXB,tCXB,gg)
gg.f=cur_globalf
}
else _w(eDXB,x[0],1,1111)
}
aBXB.wxXCkey=1
return o0WB
}
c6WB.wxXCkey=2
_2z(z,20,h7WB,e,s,gg,c6WB,'line','index','')
_(r,f5WB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/unify-price/unify-price.wxml'] = [$gwx56_XC_69, './shangou/components/unify-price/unify-price.wxml'];else __wxAppCode__['shangou/components/unify-price/unify-price.wxml'] = $gwx56_XC_69( './shangou/components/unify-price/unify-price.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/components/unify-price/unify-price.wxss'] = setCssToHead(["@font-face{font-display:swap;font-family:MeituanDigitalType-SemiBold;src:url(\x22https://s3.meituan.net/static-prod01/com.sankuai.sgmrn.sgc.standardpricecomponent-files/MeituanDigitalType-SemiBold.ttf\x22)}\n@font-face{font-display:swap;font-family:MeituanDigitalType-Bold;src:url(\x22https://s3.meituan.net/static-prod01/com.sankuai.sgmrn.sgc.standardpricecomponent-files/MeituanDigitalType-Bold.ttf\x22)}\n@font-face{font-display:swap;font-family:MeituanDigitalType-Medium;src:url(\x22https://s3.meituan.net/static-prod01/com.sankuai.sgmrn.sgc.standardpricecomponent-files/MeituanDigitalType-Medium.ttf\x22)}\n@font-face{font-display:swap;font-family:MeituanDigitalType-Regular;src:url(\x22https://s3.meituan.net/static-prod01/com.sankuai.sgmrn.sgc.standardpricecomponent-files/MeituanDigitalType-Regular.ttf\x22)}\n.",[1],"unify-price-root{display:flex;flex-direction:column}\n",],undefined,{path:"./shangou/components/unify-price/unify-price.wxss"});
}