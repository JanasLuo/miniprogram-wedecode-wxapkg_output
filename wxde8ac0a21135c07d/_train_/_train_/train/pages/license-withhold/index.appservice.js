$gwx97_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_67 || [];
function gz$gwx97_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'listText']])
Z([3,'index'])
Z([3,'license-withhold-item'])
Z([[6],[[7],[3,'item']],[3,'normalText']])
Z([[6],[[7],[3,'item']],[3,'boldTextBack']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_67=true;
var x=['./train/pages/license-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_67_1()
var aFN=_v()
_(r,aFN)
var tGN=function(bIN,eHN,oJN,gg){
var oLN=_n('view')
_rz(z,oLN,'class',2,bIN,eHN,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,3,bIN,eHN,gg)){fMN.wxVkey=1
}
var cNN=_v()
_(oLN,cNN)
if(_oz(z,4,bIN,eHN,gg)){cNN.wxVkey=1
}
fMN.wxXCkey=1
cNN.wxXCkey=1
_(oJN,oLN)
return oJN
}
aFN.wxXCkey=2
_2z(z,0,tGN,e,s,gg,aFN,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/license-withhold/index.wxml'] = [$gwx97_XC_67, './train/pages/license-withhold/index.wxml'];else __wxAppCode__['train/pages/license-withhold/index.wxml'] = $gwx97_XC_67( './train/pages/license-withhold/index.wxml' );
	;__wxRoute = "train/pages/license-withhold/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/license-withhold/index.js";define("train/pages/license-withhold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/owlPage")),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{listText:[{normalText:"本确认书由您向北京我遥我控科技有限公司（下称“商户”）以及北京钱袋宝支付技术有限公司（下称“钱袋宝”）出具，具有授权之法律效力。",boldTextLine:!1,boldTextBack:"请您务必审慎阅读、充分理解本确认书各条款内容，特别是免除或者限制责任的条款，前述条款可能以加粗字体显示，请您重点阅读。除非您已阅读并接受本确认书所有条款，否则您无权使用自动扣款服务（下称“本服务”）。您同意本确认书即视为您已同意使用本服务，并自愿承担由此导致的一切法律后果。如您有任何疑问，请您垂询钱袋宝客服：95172 /10100011。"},{normalText:"自动扣款服务，指您确认并授权商户向钱袋宝发送交易指令进行扣款，钱袋宝即可在不验证您的支付密码、短信动态码等信息的情况下，直接从您名下钱袋宝账户或您与钱袋宝绑定的银行卡（下称“账户”）或您选择的其他扣款渠道（下称“扣款渠道”）中扣划指定款项至商户指定账户。"},{normalText:"钱袋宝会在您首次使用本服务时，请您进行身份验证（即输入支付密码或进行其他生物识别验证），您进行验证后即视为您授权钱袋宝可依据商户发出的交易指令从您的账户或扣款渠道中扣划商户指定的款项至商户指定账户，且钱袋宝后续再扣款时，将无需再验证您的账户密码、短信动态码等信息。"},{normalText:"您在使用本服务期间，可以使用的其他扣款渠道，包括不限于美团卡、买单等。"},{boldTextLine:!1,boldTextBack:"在任何情况下，只要商户向钱袋宝发出支付指令，您确认并不可撤销的授权钱袋宝就可按照该指令从您名下钱袋宝实际提供的扣款渠道或您选定的扣款通道中进行资金扣划，钱袋宝对商户的支付指令的正确性、合法性、完整性、真实性不承担任何法律责任，相关法律责任由您和商户自行承担。"},{normalText:"",boldTextLine:!1,boldTextBack:"您应保证您的账户或您选择的扣款渠道中拥有足够的资金进行付款，否则因资金不足导致无法及时扣款或扣款错误、失败所产生的一切责任由您自行承担。因不可归责于钱袋宝的事由，导致的不能及时划付款项、划账错误等责任与钱袋宝无关。"},{normalText:"您确认本授权确认书是您向钱袋宝、商户做出的单方承诺，效力具有独立性，不因您与商户合同约定的任何条款无效而失效。"},{normalText:"以上授权期限为您作出本授权承诺之日起至您人停止使用本服务之日止。"},{normalText:"",boldTextLine:!1,boldTextBack:"若您与商户、钱袋宝发生任何纠纷或争议，首先应友好协商解决；协商不成的，您同意将纠纷或争议提交钱袋宝所在地有管辖权的人民法院管辖。本确认书的成立、生效、履行、解释及纠纷解决，适用中国人民共和国大陆地区法律（不包括冲突法）。"},{normalText:"",boldTextLine:!1,boldTextBack:"您确认已知悉本授权确认书所有内容（特别是加粗字体内容）的意义以及由此产生的法律效力，自愿作出上述授权且是您本人真实的意思表示，您同意承担由此带来的一切法律后果。"},{normalText:"",boldTextLine:!1,boldTextBack:"特此声明！"}]},onLoad:function(){t.hideShareMenu()},onShow:function(){}},a);
},{isPage:true,isComponent:true,currentFile:'train/pages/license-withhold/index.js'});require("train/pages/license-withhold/index.js");