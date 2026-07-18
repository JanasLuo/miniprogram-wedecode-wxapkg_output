var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['verify_mpsdk/components/common/dialog/dialog.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/common/icon/icon.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/common/loading/loading.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/common/navTip/navTip.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/common/notify/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/flow/Index/index.json'] = {"component":true,"usingComponents":{"dialog":"../../common/dialog/dialog"}};
		__wxAppCode__['verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.json'] = {"component":true,"styleIsolation":"isolated","usingComponents":{"loading":"../../common/loading/loading"},"componentPlaceholder":{"loading":"view"}};
		__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/intentionVerify.json'] = {"disableScroll":true,"component":true,"usingComponents":{"trtc-room":"./components/trtc-room/trtc-room"},"componentPlaceholder":{"result":"view"}};
		__wxAppCode__['verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/components/flow/Livingbody/livingbody.json'] = {"component":true,"usingComponents":{"dialog":"../../common/dialog/dialog"}};
		__wxAppCode__['verify_mpsdk/components/flow/Ocr/ocr.json'] = {"component":true,"usingComponents":{"dialog":"../../common/dialog/dialog","verify-nfc":"./verifyNfc/verifyNfc"},"componentPlaceholder":{"dialog":"view","verify-nfc":"view"}};
		__wxAppCode__['verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.json'] = {"component":true,"usingComponents":{"dialog":"../../../common/dialog/dialog"}};
		__wxAppCode__['verify_mpsdk/components/flow/RTLive/RTLive.json'] = {"component":true,"usingComponents":{"loading":"../../common/loading/loading","mp-icon":"../../common/icon/icon"},"componentPlaceholder":{"loading":"view"}};
		__wxAppCode__['verify_mpsdk/components/flow/Result/result.json'] = {"component":true,"usingComponents":{"dialog":"../../common/dialog/dialog"}};
		__wxAppCode__['verify_mpsdk/components/flow/Sms/sms.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['verify_mpsdk/index/index.json'] = {"disableScroll":true,"usingComponents":{"flow-intention-web":"../components/flow/IntentionWeb/IntentionWeb","flow-intention-verify":"../components/flow/IntentionVerify/intentionVerify","flow-intention-voice":"../components/flow/IntentionVerify/components/voice/voice","flow-intention-interactive":"../components/flow/IntentionInteractive/intention-interactive","cus-notify":"../components/common/notify/index","dialog":"../components/common/dialog/dialog","navtip":"../components/common/navTip/navTip","flow-index":"../components/flow/Index/index","flow-sms":"../components/flow/Sms/sms","flow-ocr":"../components/flow/Ocr/ocr","flow-rt-live":"../components/flow/RTLive/RTLive","flow-livingbody":"../components/flow/Livingbody/livingbody","flow-result":"../components/flow/Result/result"},"navigationStyle":"default","componentPlaceholder":{"intention-verify":"view","intention-interactive":"view","dialog":"view","rt-live":"view","result":"view","flow-intention-voic":"view"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./verify_mpsdk/components/flow/RTLive/RTLive.wxml"]=["./verify_mpsdk/components/flow/RTLive/template/Guid.wxml",];__WXML_DEP__["./verify_mpsdk/components/flow/Sms/sms.wxml"]=["./verify_mpsdk/templates/riskTip/riskTip.wxml",];__WXML_DEP__["./verify_mpsdk/index/index.wxml"]=["./verify_mpsdk/templates/riskTip/riskTip.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
function gz$gwx0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_1
__WXML_GLOBAL__.ops_cached.$gwx0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rtLiveGuide'])
Z([a,[3,'LiveReflect1V1 '],[[7],[3,'theme']]])
Z([3,'tip'])
Z([3,'first-tip'])
Z([3,'您即将进行实名核身验证'])
Z([3,'middle-tip'])
Z([3,'为了您顺利地通过认证，请先确认认证设备与环境满足以下条件:'])
Z([3,'img-container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'#1aad19'],[1,'#2d72f1']])
Z([3,'faceid-rtlive-tip1'])
Z([3,'手机屏幕亮度调至最大'])
Z(z[7])
Z(z[8])
Z([3,'faceid-rtlive-tip2'])
Z([3,'避免环境光线过强或过暗'])
Z(z[7])
Z(z[8])
Z([3,'faceid-rtlive-tip3'])
Z([3,'正面对准手机拍摄'])
Z([3,'handlestartRtlive'])
Z([3,'common-btn'])
Z([3,'width:80%'])
Z([3,'primary'])
Z([3,'开始识别'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_1
}
function gz$gwx0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_2)return __WXML_GLOBAL__.ops_cached.$gwx0_2
__WXML_GLOBAL__.ops_cached.$gwx0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'riskTip'])
Z([[7],[3,'isCoverView']])
Z([3,'risk-tip'])
Z([a,[[7],[3,'riskTip']]])
Z(z[2])
Z([a,z[3][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_2);return __WXML_GLOBAL__.ops_cached.$gwx0_2
}
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./verify_mpsdk/components/flow/RTLive/template/Guid.wxml','./verify_mpsdk/templates/riskTip/riskTip.wxml'];d_[x[0]]={}
d_[x[0]]["rtLiveGuide"]=function(e,s,r,gg){
var z=gz$gwx0_1()
var b=x[0]+':rtLiveGuide'
r.wxVkey=b
gg.f=$gdc(f_["./verify_mpsdk/components/flow/RTLive/template/Guid.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_oz(z,4,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_oz(z,6,e,s,gg)
_(cF,hG)
_(xC,cF)
_(oB,xC)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
var cI=_mz(z,'mp-icon',['color',8,'icon',1],[],e,s,gg)
_(oH,cI)
var oJ=_n('view')
var lK=_oz(z,10,e,s,gg)
_(oJ,lK)
_(oH,oJ)
_(oB,oH)
var aL=_n('view')
_rz(z,aL,'class',11,e,s,gg)
var tM=_mz(z,'mp-icon',['color',12,'icon',1],[],e,s,gg)
_(aL,tM)
var eN=_n('view')
var bO=_oz(z,14,e,s,gg)
_(eN,bO)
_(aL,eN)
_(oB,aL)
var oP=_n('view')
_rz(z,oP,'class',15,e,s,gg)
var xQ=_mz(z,'mp-icon',['color',16,'icon',1],[],e,s,gg)
_(oP,xQ)
var oR=_n('view')
var fS=_oz(z,18,e,s,gg)
_(oR,fS)
_(oP,oR)
_(oB,oP)
var cT=_mz(z,'button',['bindtap',19,'class',1,'style',2,'type',3],[],e,s,gg)
var hU=_oz(z,23,e,s,gg)
_(cT,hU)
_(oB,cT)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["riskTip"]=function(e,s,r,gg){
var z=gz$gwx0_2()
var b=x[1]+':riskTip'
r.wxVkey=b
gg.f=$gdc(f_["./verify_mpsdk/templates/riskTip/riskTip.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('cover-view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_oz(z,3,e,s,gg)
_(xC,oD)
_(oB,xC)
}
else{oB.wxVkey=2
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_oz(z,5,e,s,gg)
_(fE,cF)
_(oB,fE)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx0_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/RTLive/template/Guid.wxml'] = [$gwx0, './verify_mpsdk/components/flow/RTLive/template/Guid.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/RTLive/template/Guid.wxml'] = $gwx0( './verify_mpsdk/components/flow/RTLive/template/Guid.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/templates/riskTip/riskTip.wxml'] = [$gwx0, './verify_mpsdk/templates/riskTip/riskTip.wxml'];else __wxAppCode__['verify_mpsdk/templates/riskTip/riskTip.wxml'] = $gwx0( './verify_mpsdk/templates/riskTip/riskTip.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./verify_mpsdk/app.wxss"})();;__wxAppCode__['verify_mpsdk/components/flow/RTLive/template/Guid.wxss'] = setCssToHead([],undefined,{path:"./verify_mpsdk/components/flow/RTLive/template/Guid.wxss"});__wxAppCode__['verify_mpsdk/templates/riskTip/riskTip.wxss'] = setCssToHead([],undefined,{path:"./verify_mpsdk/templates/riskTip/riskTip.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/verify_mpsdk/');$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchMask'])
Z([3,'mask'])
Z([a,[3,'background-color: rgba(0, 0, 0, '],[[7],[3,'opacity']],[3,')']])
Z([a,[3,'dialog dialog-'],[[7],[3,'position']],[3,' '],[[2,'?:'],[[7],[3,'animation']],[[2,'+'],[1,'animation-'],[[7],[3,'position']]],[[2,'+'],[1,'none-animation-'],[[7],[3,'position']]]]])
Z([a,[3,'background-color:'],[[7],[3,'dialogBgColor']],[3,';width:'],[[7],[3,'width']],[3,';max-width:'],[[7],[3,'width']],[3,';'],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'top']],[1,'border-top-left-radius: 0rpx;border-top-right-radius: 0rpx;'],[1,'']],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'bottom']],[1,'border-bottom-left-radius: 0rpx;border-bottom-right-radius: 0rpx;'],[1,'']]])
Z([[7],[3,'showHeaderIcon']])
Z([3,'dialog-icon_area'])
Z([3,'iconbg'])
Z([3,'icon-box-img'])
Z([3,'75'])
Z([3,'warn'])
Z([3,'dialog--header'])
Z([a,[3,'color:'],[[7],[3,'titleColor']],z[4][7],[[2,'?:'],[[7],[3,'showHeaderIcon']],[1,'padding-top: 100rpx'],[1,'']]])
Z([a,[[7],[3,'title']]])
Z([3,'dialog--body'])
Z([3,'formSubmit'])
Z([3,'true'])
Z([3,'300'])
Z([[2,'||'],[[7],[3,'showConfirm']],[[7],[3,'showCancel']]])
Z([3,'dialog--footer'])
Z([[7],[3,'showCancel']])
Z([[7],[3,'appParameter']])
Z([3,'contact'])
Z([3,'getphonenumber'])
Z([3,'getUserinfo'])
Z([3,'launchapp'])
Z([3,'opensetting'])
Z([[2,'?:'],[[7],[3,'cancelOpenType']],[1,''],[1,'cancel']])
Z([a,[3,'dialog--footer__button dialog--footer__button-cancel '],[[2,'?:'],[[2,'!'],[[7],[3,'showConfirm']]],[1,'dialog--footer__button-single'],[1,'']]])
Z([[2,'?:'],[[7],[3,'gatherFormId']],[1,'submit'],[1,'']])
Z([[7],[3,'cancelOpenType']])
Z([[7],[3,'sessionFrom']])
Z([a,z[12][1],[[7],[3,'cancelColor']],[3,';border:'],[[7],[3,'cancelBorder']],[3,';background-color:'],[[7],[3,'cancelBackgroundColor']],z[4][7],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'bottom']],[1,'border-radius: 0rpx;'],[1,'']]])
Z([a,[[7],[3,'cancelText']]])
Z([[7],[3,'showConfirm']])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[2,'?:'],[[7],[3,'confirmOpenType']],[1,''],[1,'confirm']])
Z([a,[3,'dialog--footer__button dialog--footer__button-confirm '],[[2,'?:'],[[2,'!'],[[7],[3,'showCancel']]],[1,'dialog--footer__button-single'],[1,'']]])
Z(z[29])
Z([[7],[3,'loading']])
Z([[7],[3,'confirmOpenType']])
Z(z[31])
Z([a,z[12][1],[[7],[3,'confirmColor']],z[32][3],[[7],[3,'confirmBorder']],z[32][5],[[7],[3,'confirmBackgroundColor']],z[4][7],z[32][8]])
Z([a,[[7],[3,'confirmText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./verify_mpsdk/components/common/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oD=_mz(z,'view',['catchtouchstart',0,'class',1,'style',1],[],e,s,gg)
_(r,oD)
var fE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
_(hG,oH)
var cI=_mz(z,'icon',['class',8,'size',1,'type',2],[],e,s,gg)
_(hG,cI)
_(cF,hG)
}
var oJ=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var lK=_oz(z,13,e,s,gg)
_(oJ,lK)
_(fE,oJ)
var aL=_n('view')
_rz(z,aL,'class',14,e,s,gg)
var tM=_n('slot')
_(aL,tM)
_(fE,aL)
var eN=_mz(z,'form',['bindsubmit',15,'reportSubmit',1,'reportSubmitTimeout',2],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,18,e,s,gg)){bO.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',19,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
var fS=_mz(z,'button',['appParameter',21,'bindcontact',1,'bindgetphonenumber',2,'bindgetuserinfo',3,'bindlaunchapp',4,'bindopensetting',5,'catch:tap',6,'class',7,'formType',8,'openType',9,'sessionFrom',10,'style',11],[],e,s,gg)
var cT=_oz(z,33,e,s,gg)
_(fS,cT)
_(xQ,fS)
}
var oR=_v()
_(oP,oR)
if(_oz(z,34,e,s,gg)){oR.wxVkey=1
var hU=_mz(z,'button',['appParameter',35,'bindcontact',1,'bindgetphonenumber',2,'bindgetuserinfo',3,'bindlaunchapp',4,'bindopensetting',5,'catch:tap',6,'class',7,'formType',8,'loading',9,'openType',10,'sessionFrom',11,'style',12],[],e,s,gg)
var oV=_oz(z,48,e,s,gg)
_(hU,oV)
_(oR,hU)
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(bO,oP)
}
bO.wxXCkey=1
_(fE,eN)
cF.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/dialog/dialog.wxml'] = [$gwx0_XC_0, './verify_mpsdk/components/common/dialog/dialog.wxml'];else __wxAppCode__['verify_mpsdk/components/common/dialog/dialog.wxml'] = $gwx0_XC_0( './verify_mpsdk/components/common/dialog/dialog.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/common/dialog/dialog.wxss'] = setCssToHead(["@-webkit-keyframes modalSlideInCenter{from{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\nto{-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n}@keyframes modalSlideInCenter{from{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\nto{-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n}@-webkit-keyframes modalSlideInBottom{from{-webkit-transform:translate(-50%,150%);transform:translate(-50%,150%)}\nto{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\n}@keyframes modalSlideInBottom{from{-webkit-transform:translate(-50%,150%);transform:translate(-50%,150%)}\nto{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\n}@-webkit-keyframes modalSlideInTop{from{-webkit-transform:translate(-50%,-150%);transform:translate(-50%,-150%)}\nto{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\n}@keyframes modalSlideInTop{from{-webkit-transform:translate(-50%,-150%);transform:translate(-50%,-150%)}\nto{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\n}.",[1],"dialog-icon_area{font-size:0;left:50%;position:absolute;top:0;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"dialog-icon_area .",[1],"iconbg{background:#fff;border-radius:100%;bottom:",[0,10],";left:",[0,10],";position:absolute;right:",[0,10],";top:",[0,10],"}\n.",[1],"dialog-icon_area .",[1],"icon-box-img{margin-top:0;position:relative}\n.",[1],"dialog-icon_hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"animation-top{-webkit-animation:modalSlideInTop .4s ease;animation:modalSlideInTop .4s ease;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards}\n.",[1],"animation-bottom{-webkit-animation:modalSlideInBottom .4s ease;animation:modalSlideInBottom .4s ease;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards}\n.",[1],"animation-center{-webkit-animation:modalSlideInCenter .4s ease;animation:modalSlideInCenter .4s ease;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards}\n.",[1],"none-animation-top{-webkit-transform:translate(0,-50%);transform:translate(0,-50%)}\n.",[1],"none-animation-bottom{-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}\n.",[1],"none-animation-center{-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"mask wx-input,.",[1],"mask wx-text,.",[1],"mask wx-view{color:#333;font-size:",[0,28],"}\n.",[1],"mask{height:100%;left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:10000}\n.",[1],"dialog wx-view{word-break:break-all}\n.",[1],"dialog wx-button::after{border:none;content:\x22\x22}\n.",[1],"dialog{background-color:#fff;border-radius:",[0,14],";position:fixed;z-index:10001}\n.",[1],"dialog-center{left:50%;top:45%}\n.",[1],"dialog-top{left:50%;top:0}\n.",[1],"dialog-bottom{bottom:0;left:50%}\n.",[1],"dialog--header{font-size:",[0,36],";font-weight:400;line-height:inherit;margin-bottom:",[0,40],";padding:1.3em 1.6em .5em;text-align:center}\n.",[1],"dialog--footer{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"dialog--footer__button{-webkit-align-items:center;align-items:center;border-top:",[0,2]," solid hsla(0,0%,92%,.5);border-top-left-radius:0;border-top-right-radius:0;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:",[0,34],";height:",[0,98],";-webkit-justify-content:center;justify-content:center}\n.",[1],"dialog--footer__button-cancel{border-bottom-left-radius:",[0,14],";border-bottom-right-radius:0}\n.",[1],"dialog--footer__button-confirm{border-bottom-left-radius:",[0,0],";border-bottom-right-radius:",[0,14],"}\n.",[1],"dialog--footer__button-single{border-bottom-left-radius:",[0,14],";border-bottom-right-radius:",[0,14],"}\n.",[1],"dialog--footer wx-button:nth-child(2){border-left:",[0,2]," solid hsla(0,0%,92%,.5)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/common/dialog/dialog.wxss:1:3468)",{path:"./verify_mpsdk/components/common/dialog/dialog.wxss"});
}$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'verify-mp-icon '],[[7],[3,'icon']],[3,' '],[[7],[3,'customClass']]])
Z([a,[3,'color:'],[[7],[3,'color']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./verify_mpsdk/components/common/icon/icon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var oX=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/icon/icon.wxml'] = [$gwx0_XC_1, './verify_mpsdk/components/common/icon/icon.wxml'];else __wxAppCode__['verify_mpsdk/components/common/icon/icon.wxml'] = $gwx0_XC_1( './verify_mpsdk/components/common/icon/icon.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/common/icon/icon.wxss'] = setCssToHead(["@font-face{font-family:verify-mp;src:url(\x22data:application/x-font-woff2;charset\x3dutf-8;base64,d09GMgABAAAAAAVIAAsAAAAACmgAAAT6AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDIgqHaIZHATYCJAMUCwwABCAFhHMHWhv3CBEVpL2QfYFtw16KzS6DkICC38qFaxDw74ECCSwAAAAAIHj+26/d92ZmF3HLEvEm2kySh/Y3oZ4onUTkdLahkk3+x037ECcVh4obVTWY0kfunCQVkRtNZTPbEgCPXWBpicZRli1PPPo0+d+0DPJbm371tJURhql62C4/LTOBnb8QRoXQvbhM/Tp+dv6z9lXsEfe+9W6lJgF7CzYMSO9WGkjAu6eLcRbxDLqDxajcvAwCEIYbJGhDdGImRI2XdTZDGlz0pABZo4zX1ZRByNAKt4MQhAa+dF8LsgY8QOfRmwCr0dPLCx4iBBSeQV+obSyqEo4+a30mOZSSAswpD7fXgesrgAMwABVHZpehbm8PJlFXRFqsSdTiBuCDq0G3GlYqiREknev5x/wPD4UDFxAfWhuB7BqNvVoyx4UA90EU+uA+GLkwwD0pf1a0jjYOA4gFpBmQA2BnuBUubSeyqTE54aodBqqqiREq0XaZKH9IfGgvk/34MZB0zpMnpDTr0SOSynz48KQD9Bmx6uIp4HsnMZWF08gAswRcb7m68irCC6xg2AKrQ2yx0W3K9Qx25Fguvbt5QgzM4cZOlvRJ0I8X83BQj2bOZsyVwE1DBa5AaD19qzsGtFxvRW9iFkdmLCcNJ21PSP2X7cf1541AljpOrOmwLLApxBZQiTKzgv2xqEv2F54gdPbxmZnMQyoHKpjvP0aOVarQ/AFQJ+ls4kOMyb5NDjBjAN6+dBJBAhO9OXcNldmDUurw0zRfSFHvvhX2qJFZoVfF4sVlaglTz1ry5YxOKsvKdJUCz1DQnUvL+DJtWyynFVLdNBm1xuh1yeUK0sjmNPY4TgA55ttogU2O9eiodY5NwXWLIaaL51gX2Fxv2BDU6tUI/BgHIiNyuwyj26K+dfoVupUBYVQd9XkqTBbuyqO+T4TYMk7808kfcVpJzBx2SXZ2bim0GBoLk0cIj7qfOxZuHzwSbcBXNSUJBa1f0FxPbPZSecH7fxZ+/jrmpeZvsMfJtt+851zPoLbcMxd1RWmcAF1o05mF7caAtU8iiW30LvTKy/Mq9H5KSJhi/liNcZ6j6jVnQudzB4PrAqurA+uC/zMyMvJxB3NDF27/Tn7d/bWB1BswM5Uqb9fttKdgwlzwp2WOXUnW4SV/zHrCmv6UpNMnxmXva1UwJVoiCabeZttMt/UQPTeiSHL/w808CSdIJiW45OTx/f/bv+KNtj2Esg2TOYDPYpiAqlkbqgHg/6gxNrER82p+ynw0lZ/X9UByPk7G6voqDH+rZl0y9H8K/ztZkNVCCCggln46dYXCGe2cIp1t6nZSAccxSGhaAcJMAvgHHYzj9Xb08WICRK+dgSLACAwiLOmW7QQOMd7gQ0QohOFI3MHhaNOJAbGhAEVIABC02AYUNc4ABy1u0bnsN8BDjx/AR0sEgJEtfDwxgiLhi2CqWED2gzrngezROqPU9HN6+8Ry6lIpKmPat22seYDA9auFBw4om9lhnMtQlYCEe7hv72LYdQxWuMFc3UrVRp5HTQ/i5tybi2CqWADZD6hzHigo1xll9tHo59DbJ5ZTl0pXnwrzqx6Hku0tDQhw8SX0h3Zo6HlE5eNchkgoqWlWzz1wP0Y3drMsA7Z5rQZzdanWSNsIz8xEUq17rvr+YZb9QfrqX3YbFSNWnPhw+S/vcCva1TM6WtsgEw93nsAYAAA\x3d\x22) format(\x22woff2\x22)}\n.",[1],"verify-mp-icon{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:verify-mp!important;font-size:",[0,72],";font-style:normal}\n.",[1],"faceid-rtlive-tip1:before{content:\x22\\e63c\x22}\n.",[1],"faceid-rtlive-tip2:before{content:\x22\\e63d\x22}\n.",[1],"faceid-rtlive-tip3:before{content:\x22\\e63e\x22}\n.",[1],"faceid-cycle:before{content:\x22\\e612\x22;height:",[0,400],";width:",[0,400],"}\n.",[1],"cover-push-status{font-size:",[0,600],"!important;height:",[0,600],";margin-left:",[0,-10],";margin-top:",[0,-80],";width:",[0,600],";z-index:4}\n.",[1],"theme-green .",[1],"verify-mp-icon{color:#1aad19}\n.",[1],"theme-blue .",[1],"verify-mp-icon{color:#2d72f1}\n",],undefined,{path:"./verify_mpsdk/components/common/icon/icon.wxss"});
}$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'loading '],[[7],[3,'size']],[3,' '],[[7],[3,'theme']]])
Z([3,'circle circle1'])
Z([3,'container sector1-container'])
Z([3,'sector sector1'])
Z([3,'container sector2-container'])
Z([3,'sector sector2'])
Z([3,'circle circle2'])
Z([3,'container sector3-container'])
Z([3,'sector sector3'])
Z([3,'container sector4-container'])
Z([3,'sector sector4'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./verify_mpsdk/components/common/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var aZ=_n('view')
_rz(z,aZ,'class',0,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',1,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',3,e,s,gg)
_(e2,b3)
_(t1,e2)
var o4=_n('view')
_rz(z,o4,'class',4,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',5,e,s,gg)
_(o4,x5)
_(t1,o4)
_(aZ,t1)
var o6=_n('view')
_rz(z,o6,'class',6,e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',7,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',8,e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_n('view')
_rz(z,h9,'class',9,e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',10,e,s,gg)
_(h9,o0)
_(o6,h9)
_(aZ,o6)
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/loading/loading.wxml'] = [$gwx0_XC_2, './verify_mpsdk/components/common/loading/loading.wxml'];else __wxAppCode__['verify_mpsdk/components/common/loading/loading.wxml'] = $gwx0_XC_2( './verify_mpsdk/components/common/loading/loading.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/common/loading/loading.wxss'] = setCssToHead([".",[1],"sector{background-color:transparent;border-radius:50%}\n.",[1],"theme-blue .",[1],"sector1,.",[1],"theme-blue .",[1],"sector2{border:",[0,8]," solid #2d72f1}\n.",[1],"theme-green .",[1],"sector1,.",[1],"theme-green .",[1],"sector2{border:",[0,8]," solid #1aad19}\n.",[1],"loading{height:",[0,640],";position:relative;width:",[0,640],";z-index:6}\n.",[1],"circle{box-sizing:border-box;position:absolute}\n.",[1],"circle1{-webkit-animation:rotate 2s infinite;animation:rotate 2s infinite}\n.",[1],"circle2{-webkit-animation:rotate 1.8s infinite;animation:rotate 1.8s infinite}\n.",[1],"container{box-sizing:border-box;position:absolute}\n.",[1],"circle1{height:",[0,600],";left:",[0,20],";top:",[0,20],";width:",[0,600],"}\n.",[1],"circle2{height:",[0,640],";width:",[0,640],"}\n.",[1],"sector1,.",[1],"sector2{box-sizing:border-box;height:",[0,600],";width:",[0,600],"}\n.",[1],"sector3,.",[1],"sector4{border:1px solid #dbe1ed;box-sizing:border-box;height:",[0,640],";width:",[0,640],"}\n.",[1],"sector1{-webkit-animation:sector1 2s infinite;animation:sector1 2s infinite;-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"sector1-container{-webkit-animation:sector1-container 2s infinite;animation:sector1-container 2s infinite;-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n.",[1],"sector2-container{-webkit-animation:sector2-container 2s infinite;animation:sector2-container 2s infinite;-webkit-transform:rotate(46deg);transform:rotate(46deg)}\n.",[1],"sector3-container{-webkit-animation:sector3-container 2s infinite;animation:sector3-container 2s infinite;-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n.",[1],"sector4-container{-webkit-animation:sector4-container 2s infinite;animation:sector4-container 2s infinite;-webkit-transform:rotate(153deg);transform:rotate(153deg)}\n.",[1],"sector2{-webkit-animation:sector2 2s infinite;animation:sector2 2s infinite;-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"sector3,.",[1],"sector4{-webkit-animation:sector1 2s infinite;animation:sector1 2s infinite;border:",[0,2]," solid #dbe1ed;-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n@-webkit-keyframes rotate{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@-webkit-keyframes sector1-container{from{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n50%{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\nto{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n}@keyframes sector1-container{from{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n50%{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\nto{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n}@-webkit-keyframes sector2-container{from{-webkit-transform:rotate(54deg);transform:rotate(54deg)}\n50%{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\nto{-webkit-transform:rotate(54deg);transform:rotate(54deg)}\n}@keyframes sector2-container{from{-webkit-transform:rotate(54deg);transform:rotate(54deg)}\n50%{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\nto{-webkit-transform:rotate(54deg);transform:rotate(54deg)}\n}@-webkit-keyframes sector3-container{from{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n50%{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\nto{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n}@keyframes sector3-container{from{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n50%{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\nto{-webkit-transform:rotate(-27deg);transform:rotate(-27deg)}\n}@-webkit-keyframes sector4-container{from{-webkit-transform:rotate(153deg);transform:rotate(153deg)}\n50%{-webkit-transform:rotate(135deg);transform:rotate(135deg)}\nto{-webkit-transform:rotate(153deg);transform:rotate(153deg)}\n}@keyframes sector4-container{from{-webkit-transform:rotate(153deg);transform:rotate(153deg)}\n50%{-webkit-transform:rotate(135deg);transform:rotate(135deg)}\nto{-webkit-transform:rotate(153deg);transform:rotate(153deg)}\n}@-webkit-keyframes sector2{from{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%)}\n50%{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,96% 100%,96% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,96% 100%,96% 100%)}\nto{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%)}\n}@keyframes sector2{from{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%)}\n50%{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,96% 100%,96% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,96% 100%,96% 100%)}\nto{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,28% 100%,28% 100%)}\n}@-webkit-keyframes sector1{from{-webkit-clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0);clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0)}\n50%{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0);clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0)}\nto{-webkit-clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0);clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0)}\n}@keyframes sector1{from{-webkit-clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0);clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0)}\n50%{-webkit-clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0);clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0)}\nto{-webkit-clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0);clip-path:polygon(50% 50%,0 0,60% 0,60% 0,60% 0,60% 0)}\n}",],undefined,{path:"./verify_mpsdk/components/common/loading/loading.wxss"});
}$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([a,[[7],[3,'theme']],[3,' nav-step '],[[2,'?:'],[[7],[3,'isShowBlock']],[1,'block'],[1,'']]])
Z([[7],[3,'stepList']])
Z([3,'item'])
Z([3,'nav-item'])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'curIndex']]])
Z([3,'nav-icon nav-active'])
Z([a,[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'nav-icon nav-unActive'])
Z([a,z[7][1]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'stepList']],[3,'length']],[1,1]]],[1,false],[1,true]])
Z([3,'nav-stepLine'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curIndex']]],[1,'nav-stepStatus'],[1,'nav-stepStatusUnActive']])
Z([a,[[6],[[7],[3,'navTipTitle']],[[7],[3,'item']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./verify_mpsdk/components/common/navTip/navTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',1,e,s,gg)
var aDB=_v()
_(lCB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_n('view')
_rz(z,oJB,'class',4,bGB,eFB,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,5,bGB,eFB,gg)){fKB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',6,bGB,eFB,gg)
var oNB=_oz(z,7,bGB,eFB,gg)
_(hMB,oNB)
_(fKB,hMB)
}
else{fKB.wxVkey=2
var cOB=_n('view')
_rz(z,cOB,'class',8,bGB,eFB,gg)
var oPB=_oz(z,9,bGB,eFB,gg)
_(cOB,oPB)
_(fKB,cOB)
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,10,bGB,eFB,gg)){cLB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',11,bGB,eFB,gg)
_(cLB,lQB)
}
var aRB=_n('view')
_rz(z,aRB,'class',12,bGB,eFB,gg)
var tSB=_oz(z,13,bGB,eFB,gg)
_(aRB,tSB)
_(oJB,aRB)
fKB.wxXCkey=1
cLB.wxXCkey=1
_(oHB,oJB)
return oHB
}
aDB.wxXCkey=2
_2z(z,2,tEB,e,s,gg,aDB,'item','index','item')
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/navTip/navTip.wxml'] = [$gwx0_XC_3, './verify_mpsdk/components/common/navTip/navTip.wxml'];else __wxAppCode__['verify_mpsdk/components/common/navTip/navTip.wxml'] = $gwx0_XC_3( './verify_mpsdk/components/common/navTip/navTip.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/common/navTip/navTip.wxss'] = setCssToHead([".",[1],"theme-green .",[1],"nav-active{background:#1aad19}\n.",[1],"theme-blue .",[1],"nav-active{background:#2d72f1}\n.",[1],"nav-unActive{background:#f3f3f3;color:#848484}\n.",[1],"nav-active{color:#fff}\n.",[1],"nav-step{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding:",[0,60]," ",[0,30]," ",[0,40],"}\n.",[1],"nav-step.",[1],"block{background-color:transparent;color:transparent}\n.",[1],"nav-step.",[1],"block .",[1],"nav-stepLine{border-bottom:",[0,8]," solid transparent}\n.",[1],"nav-step.",[1],"block .",[1],"nav-lineActive{border-bottom:",[0,4]," solid transparent}\n.",[1],"nav-step.",[1],"block .",[1],"nav-stepStatus,.",[1],"nav-step.",[1],"block .",[1],"nav-stepStatusUnActive{color:transparent}\n.",[1],"nav-step.",[1],"block .",[1],"nav-active,.",[1],"nav-step.",[1],"block .",[1],"nav-unActive{background:0 0;color:transparent}\n.",[1],"nav-item{-webkit-flex:1;flex:1;float:left;text-align:center;width:auto;z-index:6}\n.",[1],"nav-icon,.",[1],"nav-item{font-size:",[0,32],";position:relative}\n.",[1],"nav-icon{border-radius:50%;font-weight:700;height:",[0,48],";line-height:",[0,48],";margin:0 auto;width:",[0,48],";z-index:888}\n.",[1],"nav-stepLine{border-bottom:",[0,8]," solid #f3f3f3;left:50%;position:absolute;top:",[0,20],";width:100%}\n.",[1],"nav-lineActive{border-bottom:",[0,4]," solid #f3f3f3}\n.",[1],"nav-stepStatus{color:#000}\n.",[1],"nav-stepStatus,.",[1],"nav-stepStatusUnActive{font-size:",[0,28],";font-weight:400;line-height:",[0,40],";padding-top:",[0,16],";text-align:center}\n.",[1],"nav-stepStatusUnActive{color:#999}\n",],undefined,{path:"./verify_mpsdk/components/common/navTip/navTip.wxss"});
}$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'message']])
Z([a,[3,'notify-view '],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'active'],[1,'']]])
Z([3,'notify-content-view'])
Z([a,[[7],[3,'message']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./verify_mpsdk/components/common/notify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
var bUB=_v()
_(r,bUB)
if(_oz(z,0,e,s,gg)){bUB.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',1,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',2,e,s,gg)
var oXB=_oz(z,3,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
_(bUB,oVB)
}
bUB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/notify/index.wxml'] = [$gwx0_XC_4, './verify_mpsdk/components/common/notify/index.wxml'];else __wxAppCode__['verify_mpsdk/components/common/notify/index.wxml'] = $gwx0_XC_4( './verify_mpsdk/components/common/notify/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/common/notify/index.wxss'] = setCssToHead([".",[1],"notify-view{opacity:0;position:fixed;top:0;transition:all .5s;width:100%;z-index:1999}\n.",[1],"active{opacity:1}\n.",[1],"warning .",[1],"notify-content-view{background-color:red}\n.",[1],"success .",[1],"notify-content-view{background-color:#1aad19}\n.",[1],"notify-content-view{background-color:rgba(0,0,0,.75);color:#fff;font-size:",[0,32],";padding:",[0,20],";text-align:center;word-break:break-all}\n",],undefined,{path:"./verify_mpsdk/components/common/notify/index.wxss"});
}$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'index-container '],[[7],[3,'theme']]])
Z([3,'index-top'])
Z([3,'index-hint'])
Z([3,'您即将进行'])
Z([3,'index-title'])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'clientName']]])
Z(z[4])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'businessName']]])
Z([3,'index-cert'])
Z([3,'margin-top:13rpx'])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'certificationCenter']]])
Z([3,'index-auth-protocol'])
Z([3,'checkboxChange'])
Z([3,'check-protocol'])
Z([a,[3,'check-protocol-box '],[[2,'?:'],[[7],[3,'indexDisableBtn']],[1,''],[1,'checked']]])
Z(z[12])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'authorizedProtocol']]])
Z([3,'switchIndexRule'])
Z([3,'color'])
Z([a,[3,'《'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'protocolTitle']],[3,'》']])
Z([3,'protocol-container'])
Z([3,'index-btn'])
Z([3,'indexToNext'])
Z([3,'common-btn primary'])
Z([[7],[3,'indexDisableBtn']])
Z([3,'btn-hover'])
Z([3,'border-radius: 8px'])
Z([3,'primary'])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'index']],[3,'nextBtnName']]])
Z([3,'index-risk-tip'])
Z([[7],[3,'index_rule']])
Z(z[17])
Z(z[17])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmColor']])
Z([3,'我知道了'])
Z([1,false])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'protocol']],[3,'title']])
Z([3,'protocol-content'])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'protocol']],[3,'clientContent']])
Z([3,'text-indent: 25px;'])
Z(z[38])
Z([3,'line'])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'protocol']],[3,'content']])
Z(z[42])
Z(z[39])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./verify_mpsdk/components/flow/Index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var cZB=_n('view')
_rz(z,cZB,'class',0,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',1,e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'class',2,e,s,gg)
var o4B=_oz(z,3,e,s,gg)
_(c3B,o4B)
_(o2B,c3B)
var l5B=_n('view')
_rz(z,l5B,'class',4,e,s,gg)
var a6B=_oz(z,5,e,s,gg)
_(l5B,a6B)
_(o2B,l5B)
var t7B=_n('view')
_rz(z,t7B,'class',6,e,s,gg)
var e8B=_oz(z,7,e,s,gg)
_(t7B,e8B)
_(o2B,t7B)
var b9B=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var o0B=_oz(z,10,e,s,gg)
_(b9B,o0B)
_(o2B,b9B)
_(cZB,o2B)
var xAC=_n('view')
_rz(z,xAC,'class',11,e,s,gg)
var oBC=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',14,e,s,gg)
_(oBC,fCC)
_(xAC,oBC)
var cDC=_n('view')
var hEC=_n('label')
_rz(z,hEC,'bindtap',15,e,s,gg)
var oFC=_oz(z,16,e,s,gg)
_(hEC,oFC)
_(cDC,hEC)
var cGC=_mz(z,'label',['bindtap',17,'class',1],[],e,s,gg)
var oHC=_oz(z,19,e,s,gg)
_(cGC,oHC)
_(cDC,cGC)
_(xAC,cDC)
_(cZB,xAC)
var lIC=_n('view')
_rz(z,lIC,'class',20,e,s,gg)
var aJC=_n('view')
_rz(z,aJC,'class',21,e,s,gg)
var tKC=_mz(z,'button',['bindtap',22,'class',1,'disabled',2,'hoverClass',3,'style',4,'type',5],[],e,s,gg)
var eLC=_oz(z,28,e,s,gg)
_(tKC,eLC)
_(aJC,tKC)
_(lIC,aJC)
var bMC=_n('view')
_rz(z,bMC,'class',29,e,s,gg)
var oNC=_n('slot')
_(bMC,oNC)
_(lIC,bMC)
_(cZB,lIC)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,30,e,s,gg)){h1B.wxVkey=1
var xOC=_mz(z,'dialog',['bindclose',31,'bindconfirm',1,'confirmColor',2,'confirmText',3,'showCancel',4,'title',5],[],e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'class',37,e,s,gg)
var hSC=_mz(z,'rich-text',['nodes',38,'style',1],[],e,s,gg)
_(oPC,hSC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,40,e,s,gg)){fQC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',41,e,s,gg)
_(fQC,oTC)
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,42,e,s,gg)){cRC.wxVkey=1
var cUC=_n('view')
var oVC=_mz(z,'rich-text',['nodes',43,'style',1],[],e,s,gg)
_(cUC,oVC)
_(cRC,cUC)
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(xOC,oPC)
_(h1B,xOC)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
_(r,cZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Index/index.wxml'] = [$gwx0_XC_5, './verify_mpsdk/components/flow/Index/index.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Index/index.wxml'] = $gwx0_XC_5( './verify_mpsdk/components/flow/Index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Index/index.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"index-container{-webkit-overflow-scrolling:touch//ios下开启惯性滚动;background:#fff;height:100vh;overflow-y:scroll}\n.",[1],"index-top{background-position-x:center;background-position-y:",[0,32],";-webkit-flex:3;flex:3;padding:0 ",[0,64]," ",[0,50],";text-align:center}\n.",[1],"theme-green .",[1],"index-top{background:url(https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/index-new/index-bg-native.png) no-repeat 0 0/100% 90%}\n.",[1],"theme-blue .",[1],"index-top{background:url(https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/index-new/index-bg.png) no-repeat 0 0/100% 90%}\n.",[1],"check-protocol{margin-right:",[0,10],"}\n.",[1],"check-protocol wx-image{height:100%;width:100%}\n.",[1],"check-protocol .",[1],"check-protocol-box{border:",[0,2]," solid #989898;border-radius:50%;box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;height:",[0,32],";margin-right:",[0,5],";width:",[0,32],"}\n.",[1],"theme-green .",[1],"check-protocol-box.",[1],"checked{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2716\x27 height\x3d\x2716\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Ccircle cx\x3d\x278\x27 cy\x3d\x278\x27 r\x3d\x278\x27 fill\x3d\x27%2357BE6A\x27/%3E%3Cpath d\x3d\x27M4.5 8 7 10.5l5-5\x27 stroke\x3d\x27%23fff\x27 stroke-linecap\x3d\x27round\x27/%3E%3C/svg%3E\x22);background-size:",[0,32]," ",[0,32],";border:none}\n.",[1],"theme-blue .",[1],"check-protocol-box.",[1],"checked{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2716\x27 height\x3d\x2716\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Ccircle cx\x3d\x278\x27 cy\x3d\x278\x27 r\x3d\x278\x27 fill\x3d\x27%232D72F1\x27/%3E%3Cpath d\x3d\x27M4.5 8 7 10.5l5-5\x27 stroke\x3d\x27%23fff\x27 stroke-linecap\x3d\x27round\x27/%3E%3C/svg%3E\x22);background-size:",[0,32]," ",[0,32],";border:none}\n.",[1],"index-auth-protocol{background-color:#fff;color:#666;display:-webkit-inline-flex;display:inline-flex;-webkit-flex:1;flex:1;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;font-size:",[0,28],";-webkit-justify-content:space-between;justify-content:space-between;opacity:.9;padding:",[0,48]," ",[0,40],"}\n.",[1],"index-cert{color:#a3a3a3!important;font-size:",[0,32],";font-weight:400}\n.",[1],"index-hint{color:#000!important;padding-top:82%}\n.",[1],"index-title{color:#000!important;font-size:",[0,56],";font-weight:600;padding-top:",[0,28],"}\n.",[1],"protocol-content{word-wrap:break-word;color:#999;font-size:",[0,30],";line-height:1.3;max-height:",[0,600],";min-height:",[0,80],";overflow-y:auto;padding:0 .8em .8em;text-align:left;word-break:break-all}\n.",[1],"protocol-container{-webkit-align-items:flex-end;align-items:flex-end;background-color:#fff;-webkit-flex:2;flex:2;margin-top:auto;padding-bottom:",[0,30],"}\n.",[1],"line{background:#888;height:",[0,2],";margin:",[0,20],"}\n.",[1],"index-risk-tip{margin:",[0,40]," ",[0,40]," 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/Index/index.wxss:1:1850)",{path:"./verify_mpsdk/components/flow/Index/index.wxss"});
}$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'video-container'])
Z([3,'video-mask'])
Z([3,'videoMask'])
Z([3,'prepare'])
Z([[7],[3,'loadingImage']])
Z([a,[3,'opacity:'],[[7],[3,'opacity']],[3,';background-color:'],[[7],[3,'backgroundColor']]])
Z([[2,'==='],[[7],[3,'stage']],[1,'comparing']])
Z([3,'l'])
Z([3,'margin-top:-26rpx;z-index: 12'])
Z([[7],[3,'isCameraOk']])
Z([3,'handleCameraError'])
Z([3,'bindinitdone'])
Z([3,'handleCameraStop'])
Z([3,'front'])
Z([3,'off'])
Z([3,'medium'])
Z([3,'low'])
Z([3,'width: 580rpx; height: 580rpx;border-radius:50%;'])
Z([a,[3,'display:'],[[7],[3,'toastDisplay']]])
Z([3,'cover-push-status-bottom'])
Z([a,[3,'background-color:'],[[7],[3,'toastColor']]])
Z([3,'cover-push-status-text'])
Z([a,[[7],[3,'toastMessage']]])
Z([3,'guide-overlay'])
Z([3,'guide-overlay-shape'])
Z([3,'capture'])
Z([3,'width: 0px; height: 0px;'])
Z([3,'2d'])
Z([[2,'!=='],[[7],[3,'stage']],[1,'init']])
Z([3,'question-container'])
Z([a,[3,'background-color: '],[[7],[3,'backSvgColor']]])
Z([3,'top-tips'])
Z([[2,'==='],[[7],[3,'stage']],[1,'question']])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/intention/loading.png'])
Z([3,'height:24rpx;width:32rpx;margin-right:8rpx'])
Z([a,[[7],[3,'replyMessage']]])
Z([3,'min-height: 150rpx;position: relative;'])
Z([[2,'==='],[[7],[3,'stage']],[1,'countdown']])
Z([3,'circle'])
Z([a,[3,'color: '],[[7],[3,'svgColor']]])
Z([a,[[7],[3,'countdownNum']]])
Z([[7],[3,'questionContent']])
Z([3,'index'])
Z([3,'item'])
Z([[2,'==='],[[6],[[6],[[7],[3,'config']],[3,'Common']],[3,'IsWxNative']],[1,true]])
Z([[2,'?:'],[[2,'<='],[[7],[3,'index']],[[7],[3,'currentTab']]],[1,'activeNative'],[1,'unactive']])
Z([[7],[3,'index']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'stage']],[1,'countdown']],[1,'opacity: 0.1'],[1,'opacity: 1']])
Z([a,[[7],[3,'item']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'config']],[3,'Common']],[3,'IsWxNative']],[1,false]])
Z([[2,'?:'],[[2,'<='],[[7],[3,'index']],[[7],[3,'currentTab']]],[1,'active'],[1,'unactive']])
Z(z[47])
Z(z[48])
Z([a,z[49][1]])
Z([[2,'==='],[[7],[3,'stage']],[1,'answer']])
Z([3,'div-microphone'])
Z([3,'img-box'])
Z([3,'share'])
Z([a,[3,'height: '],[[7],[3,'screenHeight']],[3,'px; width: '],[[7],[3,'screenWidth']],[3,'px;position:fixed;left:100%;']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var aXC=_n('view')
var tYC=_n('view')
_rz(z,tYC,'class',0,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',1,e,s,gg)
var f5C=_mz(z,'view',['class',2,'ref',1],[],e,s,gg)
var c6C=_mz(z,'image',['class',4,'src',1,'style',2],[],e,s,gg)
_(f5C,c6C)
_(o2C,f5C)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,7,e,s,gg)){x3C.wxVkey=1
var h7C=_mz(z,'loading',['size',8,'style',1],[],e,s,gg)
_(x3C,h7C)
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,10,e,s,gg)){o4C.wxVkey=1
var o8C=_mz(z,'camera',['binderror',11,'bindinitdone',1,'bindstop',2,'devicePosition',3,'flash',4,'frameSize',5,'resolution',6,'style',7],[],e,s,gg)
var c9C=_n('view')
_rz(z,c9C,'style',19,e,s,gg)
var o0C=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
_(c9C,o0C)
var lAD=_n('view')
_rz(z,lAD,'class',22,e,s,gg)
var aBD=_oz(z,23,e,s,gg)
_(lAD,aBD)
_(c9C,lAD)
_(o8C,c9C)
_(o4C,o8C)
}
var tCD=_n('view')
_rz(z,tCD,'class',24,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',25,e,s,gg)
_(tCD,eDD)
_(o2C,tCD)
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
_(tYC,o2C)
var bED=_mz(z,'canvas',['id',26,'style',1,'type',2],[],e,s,gg)
_(tYC,bED)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,29,e,s,gg)){eZC.wxVkey=1
var oFD=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var xGD=_n('view')
_rz(z,xGD,'class',32,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,33,e,s,gg)){oHD.wxVkey=1
var fID=_mz(z,'image',['src',34,'style',1],[],e,s,gg)
_(oHD,fID)
}
var cJD=_oz(z,36,e,s,gg)
_(xGD,cJD)
oHD.wxXCkey=1
_(oFD,xGD)
var hKD=_n('view')
_rz(z,hKD,'style',37,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,38,e,s,gg)){oLD.wxVkey=1
var cMD=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
var oND=_oz(z,41,e,s,gg)
_(cMD,oND)
_(oLD,cMD)
}
var lOD=_v()
_(hKD,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_v()
_(bSD,xUD)
if(_oz(z,45,eRD,tQD,gg)){xUD.wxVkey=1
var fWD=_mz(z,'text',['class',46,'id',1,'style',2],[],eRD,tQD,gg)
var cXD=_oz(z,49,eRD,tQD,gg)
_(fWD,cXD)
_(xUD,fWD)
}
var oVD=_v()
_(bSD,oVD)
if(_oz(z,50,eRD,tQD,gg)){oVD.wxVkey=1
var hYD=_mz(z,'text',['class',51,'id',1,'style',2],[],eRD,tQD,gg)
var oZD=_oz(z,54,eRD,tQD,gg)
_(hYD,oZD)
_(oVD,hYD)
}
xUD.wxXCkey=1
oVD.wxXCkey=1
return bSD
}
lOD.wxXCkey=2
_2z(z,42,aPD,e,s,gg,lOD,'item','index','index')
oLD.wxXCkey=1
_(oFD,hKD)
_(eZC,oFD)
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,55,e,s,gg)){b1C.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',56,e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',57,e,s,gg)
_(c1D,o2D)
_(b1C,c1D)
}
eZC.wxXCkey=1
b1C.wxXCkey=1
_(aXC,tYC)
var l3D=_mz(z,'canvas',['canvasId',58,'style',1],[],e,s,gg)
_(aXC,l3D)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxml'] = [$gwx0_XC_6, './verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxml'] = $gwx0_XC_6( './verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxss'] = setCssToHead([".",[1],"container{-webkit-align-items:center;align-items:center;box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"container,.",[1],"video-container{display:-webkit-flex;display:flex}\n.",[1],"video-container{height:",[0,580],";-webkit-justify-content:center;justify-content:center;margin:",[0,12.8]," 0 0;position:relative;width:",[0,580],"}\n.",[1],"top-tips{font-size:",[0,28],";font-weight:400;padding:0 0 ",[0,20],";text-align:center;z-index:9}\n.",[1],"cover-push-status-image{height:",[0,584],";left:0;position:absolute;top:",[0,-2],";width:",[0,584],";z-index:4}\n.",[1],"video-container .",[1],"video-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,644],";-webkit-justify-content:center;justify-content:center;position:absolute;top:",[0,-30],";width:",[0,644],"}\n.",[1],"video-container .",[1],"video-mask .",[1],"border{position:absolute;width:100%}\n.",[1],"video-container .",[1],"video-mask .",[1],"prepare{border-radius:50%;height:",[0,580],";overflow:hidden;position:absolute;width:",[0,580],"}\n.",[1],"video-container .",[1],"video-back{border-radius:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;z-index:2}\n.",[1],"video-container .",[1],"video-loading{bottom:0;margin:auto;position:absolute;top:0;z-index:4}\n.",[1],"question-container{word-wrap:break-word;border-radius:16px;display:block;font-size:",[0,32],";margin:",[0,56]," 0 ",[0,30],";min-height:",[0,150],";padding:",[0,38]," ",[0,15],";width:90%;z-index:9}\n.",[1],"cover-push-status-bottom{bottom:0;color:transparent;height:",[0,90],";position:absolute;width:100%}\n.",[1],"cover-push-status-text{bottom:0;color:#fff;font-size:",[0,28],";line-height:",[0,90],";padding-bottom:",[0,6],";position:absolute;text-align:center;width:100%}\n.",[1],"activeNative{color:#07c160}\n.",[1],"active{color:#2d72f1}\n.",[1],"guide-overlay{background:linear-gradient(transparent,transparent);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"guide-overlay-shape{box-shadow:0 0 0 9999px #fff;height:",[0,580],";left:calc(50% - ",[0,290],");width:",[0,580],";z-index:2}\n.",[1],"circle,.",[1],"guide-overlay-shape{border-radius:50%;position:absolute}\n.",[1],"circle{background-color:#fff;bottom:0;font-size:36px;font-weight:600;height:",[0,160],";left:0;line-height:",[0,160],";margin:auto;right:0;text-align:center;top:0;width:",[0,160],";z-index:10}\n.",[1],"div-microphone{display:-webkit-flex;display:flex;height:",[0,96],";left:0;right:0;width:",[0,96],";z-index:16}\n@-webkit-keyframes gif-microphone{0%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cg filter\x3d\x27url(%23a)\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id\x3d\x27a\x27 x\x3d\x270\x27 y\x3d\x270\x27 width\x3d\x2748\x27 height\x3d\x2748\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeColorMatrix in\x3d\x27SourceAlpha\x27 values\x3d\x270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\x27 result\x3d\x27hardAlpha\x27/%3E%3CfeOffset/%3E%3CfeComposite in2\x3d\x27hardAlpha\x27 operator\x3d\x27out\x27/%3E%3CfeColorMatrix values\x3d\x270 0 0 0 0.0588235 0 0 0 0 0.721569 0 0 0 0 0.498039 0 0 0 0.25 0\x27/%3E%3CfeBlend in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27effect1_dropShadow_1187_3061\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27effect1_dropShadow_1187_3061\x27 result\x3d\x27shape\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22)}\n25%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath d\x3d\x27M21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/svg%3E\x22)}\n50%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath fill\x3d\x27%230DC160\x27 d\x3d\x27M21.375 16.125h5.25v2.625h-5.25zM21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0Z\x27/%3E%3C/svg%3E\x22)}\n75%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath fill\x3d\x27%230DC160\x27 d\x3d\x27M21.375 16.125h5.25v2.625h-5.25zM21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0ZM21.375 14.375a2.625 2.625 0 0 1 5.25 0h-5.25Z\x27/%3E%3C/svg%3E\x22)}\n100%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cg filter\x3d\x27url(%23a)\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id\x3d\x27a\x27 x\x3d\x270\x27 y\x3d\x270\x27 width\x3d\x2748\x27 height\x3d\x2748\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeColorMatrix in\x3d\x27SourceAlpha\x27 values\x3d\x270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\x27 result\x3d\x27hardAlpha\x27/%3E%3CfeOffset/%3E%3CfeComposite in2\x3d\x27hardAlpha\x27 operator\x3d\x27out\x27/%3E%3CfeColorMatrix values\x3d\x270 0 0 0 0.0588235 0 0 0 0 0.721569 0 0 0 0 0.498039 0 0 0 0.25 0\x27/%3E%3CfeBlend in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27effect1_dropShadow_1187_3061\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27effect1_dropShadow_1187_3061\x27 result\x3d\x27shape\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22)}\n}@keyframes gif-microphone{0%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cg filter\x3d\x27url(%23a)\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id\x3d\x27a\x27 x\x3d\x270\x27 y\x3d\x270\x27 width\x3d\x2748\x27 height\x3d\x2748\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeColorMatrix in\x3d\x27SourceAlpha\x27 values\x3d\x270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\x27 result\x3d\x27hardAlpha\x27/%3E%3CfeOffset/%3E%3CfeComposite in2\x3d\x27hardAlpha\x27 operator\x3d\x27out\x27/%3E%3CfeColorMatrix values\x3d\x270 0 0 0 0.0588235 0 0 0 0 0.721569 0 0 0 0 0.498039 0 0 0 0.25 0\x27/%3E%3CfeBlend in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27effect1_dropShadow_1187_3061\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27effect1_dropShadow_1187_3061\x27 result\x3d\x27shape\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22)}\n25%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath d\x3d\x27M21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/svg%3E\x22)}\n50%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath fill\x3d\x27%230DC160\x27 d\x3d\x27M21.375 16.125h5.25v2.625h-5.25zM21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0Z\x27/%3E%3C/svg%3E\x22)}\n75%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath fill\x3d\x27%230DC160\x27 d\x3d\x27M21.375 16.125h5.25v2.625h-5.25zM21.375 20.5h5.25a2.625 2.625 0 0 1-5.25 0ZM21.375 14.375a2.625 2.625 0 0 1 5.25 0h-5.25Z\x27/%3E%3C/svg%3E\x22)}\n100%{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2748\x27 height\x3d\x2748\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cg filter\x3d\x27url(%23a)\x27%3E%3Crect x\x3d\x2718.313\x27 y\x3d\x278.313\x27 width\x3d\x2711.375\x27 height\x3d\x2718.375\x27 rx\x3d\x275.688\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath d\x3d\x27M35.375 21c0 6.282-5.093 11.375-11.375 11.375S12.625 27.282 12.625 21M17.175 38.612h13.65\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x272.625\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M25.313 33.1v4.55h-2.625V33.1h2.625Z\x27 fill\x3d\x27%230DC160\x27/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id\x3d\x27a\x27 x\x3d\x270\x27 y\x3d\x270\x27 width\x3d\x2748\x27 height\x3d\x2748\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeColorMatrix in\x3d\x27SourceAlpha\x27 values\x3d\x270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\x27 result\x3d\x27hardAlpha\x27/%3E%3CfeOffset/%3E%3CfeComposite in2\x3d\x27hardAlpha\x27 operator\x3d\x27out\x27/%3E%3CfeColorMatrix values\x3d\x270 0 0 0 0.0588235 0 0 0 0 0.721569 0 0 0 0 0.498039 0 0 0 0.25 0\x27/%3E%3CfeBlend in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27effect1_dropShadow_1187_3061\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27effect1_dropShadow_1187_3061\x27 result\x3d\x27shape\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22)}\n}.",[1],"img-box{-webkit-animation:gif-microphone 1.6s infinite;animation:gif-microphone 1.6s infinite;background-repeat:no-repeat;background-size:100% 100%;border-radius:50%;height:",[0,96],";width:",[0,96],";z-index:16}\n",],undefined,{path:"./verify_mpsdk/components/flow/IntentionInteractive/intention-interactive.wxss"});
}$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'1v1'])
Z([a,[3,'template-1v1 '],[[2,'?:'],[[2,'!'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'common']],[3,'IsWxNative']]],[[2,'&&'],[[7],[3,'theme']],[[2,'==='],[[6],[[7],[3,'theme']],[3,'primaryColor']],[1,'blue']]]]],[1,'theme-green'],[1,'theme-blue']]])
Z([[2,'||'],[[7],[3,'isLoading']],[[2,'!'],[[7],[3,'isauthok']]]])
Z([3,'loading'])
Z([3,'loading-text'])
Z([3,'您即将进行意愿确认...'])
Z(z[2])
Z([3,'cover-loading-image'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/loading1.png'])
Z(z[2])
Z([3,'cover-loading-image-border'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/loading2.png'])
Z([a,[3,'view-container pusher-container '],[[7],[3,'pusherStatus']],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'pusher']],[3,'isVisible']],[[7],[3,'isauthok']]],[1,''],[1,'none']]])
Z([[6],[[7],[3,'pusher']],[3,'url']])
Z([3,'3:4'])
Z([3,'high'])
Z([1,0])
Z([3,'voicecall'])
Z([1,true])
Z([1,false])
Z(z[19])
Z(z[16])
Z([3,'_pusherAudioVolumeNotify'])
Z([3,'_pusherBGMCompleteHandler'])
Z([3,'_pusherBGMProgressHandler'])
Z([3,'_pusherBGMStartHandler'])
Z([3,'_pusherErrorHandler'])
Z([3,'_pusherNetStatusHandler'])
Z([3,'_pusherStateChangeHandler'])
Z([3,'pusher'])
Z(z[19])
Z([3,'front'])
Z(z[19])
Z(z[19])
Z(z[18])
Z([3,'false'])
Z(z[18])
Z([3,'auto'])
Z([1,1000])
Z(z[38])
Z([3,'FHD'])
Z(z[19])
Z([3,'\x27vertical\x27'])
Z(z[19])
Z([3,'width: 580rpx; height: 580rpx;'])
Z(z[13])
Z([1,300])
Z(z[46])
Z([3,'https://mc.qcloudimg.com/static/img/daeed8616ac5df256c0591c22a65c4d3/pause_publish.jpg'])
Z(z[16])
Z(z[18])
Z([[2,'&&'],[[7],[3,'isauthok']],[[2,'!'],[[7],[3,'isLoading']]]])
Z([3,'cover-pusher-container'])
Z(z[51])
Z([a,z[12][2],[3,' cover-push-status-bottom']])
Z([a,[[7],[3,'tostText']]])
Z(z[51])
Z([a,z[12][2],[3,' cover-push-status-text']])
Z([a,z[55][1]])
Z(z[51])
Z([3,'cover-push-status-image'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/circle.png'])
Z(z[51])
Z([a,z[12][2],[3,' cover-push-status-image-circle']])
Z([3,'bottom-tips'])
Z([3,'bottom-tips-text'])
Z([a,[[7],[3,'tipText']]])
Z([3,'bottom-msgs-text'])
Z([a,[[7],[3,'msgText']]])
Z([3,'bottom-btns'])
Z([[2,'==='],[[7],[3,'videoStatus']],[1,'pending']])
Z([3,'startRecord'])
Z([3,'common-btn'])
Z([[2,'||'],[[2,'!'],[[7],[3,'canStartRecord']]],[[7],[3,'hasStartRecord']]])
Z([3,'primary'])
Z([3,'开始朗读文字'])
Z([[2,'==='],[[7],[3,'videoStatus']],[1,'start']])
Z([3,'handleStopBtn'])
Z([[2,'<'],[[7],[3,'recordDuration']],[1,5]])
Z([3,'warn'])
Z([3,'点击结束录制'])
Z(z[78])
Z([3,'('])
Z([a,[[2,'-'],[1,5],[[7],[3,'recordDuration']]],[3,'s']])
Z([3,')'])
Z([3,'trtc-room-container'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'pusher',[[7],[3,'pusher']]],[[8],'tostText',[[7],[3,'tostText']]]],[[8],'tipText',[[7],[3,'tipText']]]],[[8],'msgText',[[7],[3,'msgText']]]],[[8],'pusherStatus',[[7],[3,'pusherStatus']]]],[[8],'videoStatus',[[7],[3,'videoStatus']]]],[[8],'token',[[7],[3,'token']]]],[[8],'canStartRecord',[[7],[3,'canStartRecord']]]],[[8],'recordDuration',[[7],[3,'recordDuration']]]],[[8],'isLoading',[[7],[3,'isLoading']]]],[[8],'common',[[7],[3,'common']]]],[[8],'theme',[[7],[3,'theme']]]],[[8],'recordmax',[[7],[3,'recordmax']]]],[[8],'isauthok',[[7],[3,'isauthok']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml'];d_[x[0]]={}
d_[x[0]]["1v1"]=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var b=x[0]+':1v1'
r.wxVkey=b
gg.f=$gdc(f_["./verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',4,e,s,gg)
var oH=_oz(z,5,e,s,gg)
_(hG,oH)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var cI=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(fE,cI)
}
var cF=_v()
_(oD,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(cF,oJ)
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
var lK=_n('view')
_rz(z,lK,'class',12,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
var bO=_mz(z,'live-pusher',['aspect',14,'audioQuality',1,'audioReverbType',2,'audioVolumeType',3,'autoFocus',4,'autopush',5,'backgroundMute',6,'beauty',7,'bindaudiovolumenotify',8,'bindbgmcomplete',9,'bindbgmprogress',10,'bindbgmstart',11,'binderror',12,'bindnetstatus',13,'bindstatechange',14,'class',15,'debug',16,'devicePosition',17,'enableAgc',18,'enableAns',19,'enableCamera',20,'enableEarMonitor',21,'enableMic',22,'localMirror',23,'maxBitrate',24,'minBitrate',25,'mode',26,'muted',27,'orientation',28,'remoteMirror',29,'style',30,'url',31,'videoHeight',32,'videoWidth',33,'waitingImage',34,'whiteness',35,'zoom',36],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,51,e,s,gg)){oP.wxVkey=1
var xQ=_n('cover-view')
_rz(z,xQ,'class',52,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,53,e,s,gg)){oR.wxVkey=1
var cT=_n('cover-view')
_rz(z,cT,'class',54,e,s,gg)
var hU=_oz(z,55,e,s,gg)
_(cT,hU)
_(oR,cT)
}
var fS=_v()
_(xQ,fS)
if(_oz(z,56,e,s,gg)){fS.wxVkey=1
var oV=_n('cover-view')
_rz(z,oV,'class',57,e,s,gg)
var cW=_oz(z,58,e,s,gg)
_(oV,cW)
_(fS,oV)
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
}
oP.wxXCkey=1
_(aL,bO)
}
var tM=_v()
_(lK,tM)
if(_oz(z,59,e,s,gg)){tM.wxVkey=1
var oX=_mz(z,'cover-image',['class',60,'src',1],[],e,s,gg)
_(tM,oX)
}
var eN=_v()
_(lK,eN)
if(_oz(z,62,e,s,gg)){eN.wxVkey=1
var lY=_n('cover-view')
_rz(z,lY,'class',63,e,s,gg)
_(eN,lY)
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oB,lK)
var aZ=_n('view')
_rz(z,aZ,'class',64,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',65,e,s,gg)
var e2=_oz(z,66,e,s,gg)
_(t1,e2)
_(aZ,t1)
var b3=_n('view')
_rz(z,b3,'class',67,e,s,gg)
var o4=_oz(z,68,e,s,gg)
_(b3,o4)
_(aZ,b3)
_(oB,aZ)
var x5=_n('view')
_rz(z,x5,'class',69,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,70,e,s,gg)){o6.wxVkey=1
var c8=_mz(z,'button',['bindtap',71,'class',1,'disabled',2,'type',3],[],e,s,gg)
var h9=_oz(z,75,e,s,gg)
_(c8,h9)
_(o6,c8)
}
var f7=_v()
_(x5,f7)
if(_oz(z,76,e,s,gg)){f7.wxVkey=1
var o0=_mz(z,'button',['bindtap',77,'disabled',1,'type',2],[],e,s,gg)
var oBB=_oz(z,80,e,s,gg)
_(o0,oBB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,81,e,s,gg)){cAB.wxVkey=1
var lCB=_oz(z,82,e,s,gg)
_(cAB,lCB)
var aDB=_n('text')
var tEB=_oz(z,83,e,s,gg)
_(aDB,tEB)
_(cAB,aDB)
var eFB=_oz(z,84,e,s,gg)
_(cAB,eFB)
}
cAB.wxXCkey=1
_(f7,o0)
}
o6.wxXCkey=1
f7.wxXCkey=1
_(oB,x5)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var t5D=_n('view')
_rz(z,t5D,'class',85,e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=_oz(z,87,e,s,gg)
var o8D=_gd(x[0],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[0],1,3131)
_(r,t5D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml'] = [$gwx0_XC_7, './verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml'] = $gwx0_XC_7( './verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxss'] = setCssToHead([".",[1],"player{height:100%;width:100%}\n.",[1],"trtc-room-container .",[1],"btn-hover{background-color:#d1d1d1}\n.",[1],"none,.",[1],"template-1v1 .",[1],"view-container.",[1],"none,.",[1],"template-grid .",[1],"view-container.",[1],"none,.",[1],"view-container.",[1],"none{display:none!important}\n.",[1],"template-1v1,.",[1],"view-container{background-color:#fff}\n.",[1],"template-1v1{height:calc(100vh - ",[0,190],");margin-top:",[0,0],";position:relative;width:100vw}\n.",[1],"template-1v1 .",[1],"pusher-container{height:",[0,580],";position:relative;width:100%}\n.",[1],"pusher{background-color:#fff;border:none;border-radius:50%;box-sizing:border-box;height:",[0,580],";left:50%;margin-left:",[0,-290],";overflow:hidden;padding:0;position:absolute;top:0;width:",[0,580],"}\n.",[1],"template-1v1 .",[1],"loading{background:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh;position:absolute;width:100%;z-index:10}\n.",[1],"template-1v1 .",[1],"loading-text{font-size:",[0,32],";font-weight:700;padding-top:",[0,80],";text-align:center;width:100%}\n.",[1],"template-1v1 .",[1],"player-container:nth-child(1){height:20vh;position:absolute;right:8vw;top:10vh;width:32vw;z-index:3}\n.",[1],"template-1v1 .",[1],"handle-btns{bottom:15vh;width:100vw}\n.",[1],"template-1v1 .",[1],"bottom-btns,.",[1],"template-1v1 .",[1],"handle-btns{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;position:absolute;z-index:3}\n.",[1],"template-1v1 .",[1],"bottom-btns{bottom:",[0,80],";margin-left:10%;width:80%}\n.",[1],"template-1v1 .",[1],"bottom-btns wx-button{width:100%}\n.",[1],"template-1v1 .",[1],"bottom-btns wx-text{font-family:Arial,Helvetica,sans-serif}\n.",[1],"template-1v1 .",[1],"bottom-tips{max-height:calc(100vh - 122px - ",[0,680],");overflow-y:scroll;width:100vw}\n.",[1],"template-1v1 .",[1],"bottom-tips .",[1],"bottom-msgs-text,.",[1],"template-1v1 .",[1],"bottom-tips .",[1],"bottom-tips-text{margin-top:",[0,10],";padding:0 10%}\n.",[1],"template-1v1 .",[1],"bottom-tips .",[1],"bottom-tips-text{color:#1aad19;font-size:",[0,28],";font-weight:700}\n.",[1],"template-1v1 .",[1],"bottom-tips .",[1],"bottom-msgs-text{font-size:",[0,32],";font-weight:700}\n.",[1],"template-1v1 .",[1],"btn-normal{-webkit-align-items:center;align-items:center;background:#fff;border-radius:50%;box-sizing:border-box;display:-webkit-flex;display:flex;height:8vh;-webkit-justify-content:center;justify-content:center;width:8vh}\n.",[1],"template-1v1 .",[1],"btn-hangup .",[1],"btn-image,.",[1],"template-1v1 .",[1],"btn-normal .",[1],"btn-image{height:6vh;width:6vh}\n.",[1],"template-1v1 .",[1],"btn-hangup{-webkit-align-items:center;align-items:center;background:#f75c45;border-radius:50%;box-sizing:border-box;display:-webkit-flex;display:flex;height:10vh;-webkit-justify-content:center;justify-content:center;width:10vh}\n.",[1],"mask{background-image:url(https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/others/20200727162607_oT5SCmSYKg.png);background-repeat:no-repeat;background-size:100% 100%;border-bottom:5vh solid transparent;border-top:100vh solid rgba(0,0,0,.4);bottom:0;box-sizing:content-box;height:160.8vw;left:0;position:absolute;width:100vw;z-index:2}\n.",[1],"cover-pusher-container{height:100%;position:relative;width:100%}\n.",[1],"cover-push-status-image-circle{border:",[0,6]," solid #fff;border-radius:100%;box-sizing:border-box;height:",[0,584],";left:50%;margin-left:",[0,-292],";margin-top:",[0,-2],";position:absolute;top:0;width:",[0,584],";z-index:3}\n.",[1],"success.",[1],"cover-push-status-image-circle{border:",[0,6]," solid green}\n.",[1],"error.",[1],"cover-push-status-image-circle{border:",[0,6]," solid red}\n.",[1],"cover-push-status-image{height:",[0,584],";left:50%;margin-left:",[0,-292],";position:absolute;top:",[0,-2],";width:",[0,584],";z-index:4}\n.",[1],"cover-push-status-bottom{background-color:red;bottom:0;color:transparent;height:",[0,100],";position:absolute;width:100%;z-index:2}\n.",[1],"cover-push-status-text{bottom:0;color:#fff;font-size:",[0,24],";line-height:",[0,100],";padding-bottom:",[0,6],";position:absolute;text-align:center;width:100%;z-index:3}\n.",[1],"success.",[1],"cover-push-status-bottom{background-color:rgba(0,255,0,.6)}\n.",[1],"info.",[1],"cover-push-status-bottom{background-color:rgba(0,0,0,.6)}\n.",[1],"error.",[1],"cover-push-status-bottom{background-color:rgba(255,0,0,.6)}\n.",[1],"cover-loading-image{height:",[0,520],";left:50%;margin-left:",[0,-260],";position:absolute;top:",[0,260],";width:",[0,520],";z-index:11}\n.",[1],"cover-loading-image-border{height:",[0,600],";left:50%;margin-left:",[0,-300],";position:absolute;top:",[0,220],";width:",[0,600],";z-index:11}\n.",[1],"theme-green .",[1],"bottom-tips .",[1],"bottom-tips-text{color:#1aad19}\n.",[1],"theme-green .",[1],"success.",[1],"cover-push-status-image-circle{border:",[0,6]," solid #1aad19}\n.",[1],"theme-green .",[1],"success.",[1],"cover-push-status-bottom{background-color:rgba(0,255,0,.6)}\n.",[1],"theme-green wx-button[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-blue .",[1],"bottom-tips .",[1],"bottom-tips-text{color:#0079ff}\n.",[1],"theme-blue .",[1],"success.",[1],"cover-push-status-image-circle{border:",[0,6]," solid #0079ff}\n.",[1],"theme-blue .",[1],"success.",[1],"cover-push-status-bottom{background-color:rgba(0,121,255,.6)}\n.",[1],"theme-blue wx-button[type\x3dprimary]{background-color:#0079ff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxss:1:4527)",{path:"./verify_mpsdk/components/flow/IntentionVerify/components/trtc-room/trtc-room.wxss"});
}$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'voice-container '],[[7],[3,'theme']]])
Z([3,'video-image'])
Z([a,[3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/record-'],[[7],[3,'voiceStatus']],[3,'.png']])
Z([3,'voice-tips'])
Z([[7],[3,'voiceStatusMsg']])
Z([a,[[7],[3,'voiceStatusMsg']]])
Z([3,'请点击“开始检测”，然后在'])
Z([3,'color:red'])
Z([3,'5秒内'])
Z([3,'用普通话清晰、大声地朗读下面的文字。'])
Z([[2,'||'],[[2,'==='],[[7],[3,'voiceStatus']],[1,'pending']],[[2,'==='],[[7],[3,'voiceStatus']],[1,'start']]])
Z([3,'voice-content'])
Z([3,'“春眠不觉晓”'])
Z([3,'bottom-btns'])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'pending']])
Z([3,'startRecorder'])
Z([3,'common-btn w100'])
Z([3,'primary'])
Z([3,'开始检测'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'voiceStatus']],[1,'start']],[[2,'<='],[[7],[3,'recordDuration']],[1,5]]])
Z([3,'stopRecorder'])
Z([3,'w100'])
Z([3,'warn'])
Z([3,'剩余'])
Z([a,[[2,'-'],[1,5],[[7],[3,'recordDuration']]],[3,'s']])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'finish']])
Z([3,'handleVoiceTryAgain'])
Z(z[21])
Z(z[17])
Z([3,'继续认证'])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'error']])
Z([3,'tryagainRecorder'])
Z(z[21])
Z(z[17])
Z([3,'重新检测'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var hCE=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(fAE,hCE)
var oDE=_n('view')
_rz(z,oDE,'class',3,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,4,e,s,gg)){cEE.wxVkey=1
var oFE=_oz(z,5,e,s,gg)
_(cEE,oFE)
}
else{cEE.wxVkey=2
var lGE=_oz(z,6,e,s,gg)
_(cEE,lGE)
var aHE=_n('text')
_rz(z,aHE,'style',7,e,s,gg)
var tIE=_oz(z,8,e,s,gg)
_(aHE,tIE)
_(cEE,aHE)
var eJE=_oz(z,9,e,s,gg)
_(cEE,eJE)
}
cEE.wxXCkey=1
_(fAE,oDE)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,10,e,s,gg)){cBE.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',11,e,s,gg)
var oLE=_oz(z,12,e,s,gg)
_(bKE,oLE)
_(cBE,bKE)
}
var xME=_n('view')
_rz(z,xME,'class',13,e,s,gg)
var oNE=_v()
_(xME,oNE)
if(_oz(z,14,e,s,gg)){oNE.wxVkey=1
var oRE=_mz(z,'button',['bindtap',15,'class',1,'type',2],[],e,s,gg)
var cSE=_oz(z,18,e,s,gg)
_(oRE,cSE)
_(oNE,oRE)
}
var fOE=_v()
_(xME,fOE)
if(_oz(z,19,e,s,gg)){fOE.wxVkey=1
var oTE=_mz(z,'button',['bindtap',20,'class',1,'type',2],[],e,s,gg)
var lUE=_oz(z,23,e,s,gg)
_(oTE,lUE)
var aVE=_n('text')
var tWE=_oz(z,24,e,s,gg)
_(aVE,tWE)
_(oTE,aVE)
_(fOE,oTE)
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,25,e,s,gg)){cPE.wxVkey=1
var eXE=_mz(z,'button',['bindtap',26,'class',1,'type',2],[],e,s,gg)
var bYE=_oz(z,29,e,s,gg)
_(eXE,bYE)
_(cPE,eXE)
}
var hQE=_v()
_(xME,hQE)
if(_oz(z,30,e,s,gg)){hQE.wxVkey=1
var oZE=_mz(z,'button',['bindtap',31,'class',1,'type',2],[],e,s,gg)
var x1E=_oz(z,34,e,s,gg)
_(oZE,x1E)
_(hQE,oZE)
}
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
hQE.wxXCkey=1
_(fAE,xME)
cBE.wxXCkey=1
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'] = [$gwx0_XC_8, './verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'] = $gwx0_XC_8( './verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"voice-container{background-color:#fff;height:calc(100vh - 100px);margin-top:20px;position:relative;text-align:center;width:100vw}\n.",[1],"voice-container .",[1],"bottom-btns{bottom:8vh;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;margin-left:10%;position:absolute;width:80%;z-index:3}\n.",[1],"voice-tips{margin-left:10%;margin-top:20px;width:80%}\n.",[1],"voice-content{font-size:20px;margin-top:80px;text-align:center}\n.",[1],"video-image{display:inline-block;height:96px;width:96px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss:1:858)",{path:"./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss"});
}$gwx0_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_9 || [];
function gz$gwx0_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleExit'])
Z([[6],[[7],[3,'cmsConfig']],[3,'Common']])
Z([[7],[3,'rtcConfig']])
Z([3,'trtc-component'])
Z([[7],[3,'isAsrAuthOk']])
Z([[7],[3,'recordDurationMax']])
Z([[7],[3,'theme']])
Z([[7],[3,'token']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_9=true;
var x=['./verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_9_1()
var f3E=_n('view')
var c4E=_mz(z,'trtc-room',['bind:exitroom',0,'common',1,'config',1,'id',2,'isauthok',3,'recordmax',4,'theme',5,'token',6],[],e,s,gg)
_(f3E,c4E)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxml'] = [$gwx0_XC_9, './verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxml'] = $gwx0_XC_9( './verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxss'] = setCssToHead([],undefined,{path:"./verify_mpsdk/components/flow/IntentionVerify/intentionVerify.wxss"});
}$gwx0_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_10 || [];
function gz$gwx0_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'IntentionLoad'])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_10=true;
var x=['./verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_10_1()
var o6E=_mz(z,'web-view',['bindload',0,'src',1],[],e,s,gg)
_(r,o6E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxml'] = [$gwx0_XC_10, './verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxml'] = $gwx0_XC_10( './verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxss'] = setCssToHead([],undefined,{path:"./verify_mpsdk/components/flow/IntentionWeb/IntentionWeb.wxss"});
}$gwx0_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_11 || [];
function gz$gwx0_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'theme']],[3,' '],[[7],[3,'themeLayout']]])
Z([3,'none'])
Z([3,'false'])
Z([[2,'&&'],[[7],[3,'isShowGuide']],[[2,'!'],[[7],[3,'isShowCamera']]]])
Z([3,'livingbody-guide-title'])
Z([3,'实名核身验证流程'])
Z([[2,'==='],[[7],[3,'livingbodyType']],[1,0]])
Z([3,'livingbody-guide-imgview'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/hint-heshen-number.png'])
Z([[2,'==='],[[7],[3,'livingbodyType']],[1,1]])
Z(z[7])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/hint-heshen-action.png'])
Z(z[7])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/hint-heshen-silent.png'])
Z([3,'livingbody-guide-btnview'])
Z([3,'livingbodyStartToRecord'])
Z([3,'common-btn'])
Z([[7],[3,'isNotPrepareOk']])
Z([3,'common-btn-hover'])
Z([3,'primary'])
Z([3,'开始识别'])
Z([3,'livingbody-guide-showdialog'])
Z([3,'switchLivingbodyDialog'])
Z([3,'padding:5px 10px'])
Z([3,'查看规范'])
Z([3,'livingbody-risk-tip'])
Z([3,'default'])
Z([[7],[3,'isShowCamera']])
Z([3,'position:absolute;top:0;bottom:0;width:100%;'])
Z([3,'ocrCameraError'])
Z([3,'liveCameraDone'])
Z([3,'bindstop'])
Z([3,'livingbody-camera'])
Z([3,'front'])
Z([3,'off'])
Z([3,'position:absolute;top:0;bottom:0;width:100%;height:100%'])
Z([3,'livingbody-title'])
Z(z[25])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']])
Z([3,'risk-tip'])
Z([a,[[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']]])
Z([a,[[7],[3,'livingbodyTitle']]])
Z([3,'livingbody-bg'])
Z([[2,'+'],[[2,'+'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/livingbody/faceyzbg-'],[[7],[3,'themeLayout']]],[1,'.png']])
Z(z[6])
Z([[7],[3,'isPrepare']])
Z([3,'livingbody-number-pre'])
Z([3,'准备读数...'])
Z([3,'livingbody-number-hint'])
Z([a,[3,'lvingbody-number-text '],[[6],[[7],[3,'curNumberStatus']],[1,0]]])
Z([a,[[6],[[7],[3,'curNumber']],[1,0]]])
Z([a,z[49][1],[[6],[[7],[3,'curNumberStatus']],[1,1]]])
Z([a,[[6],[[7],[3,'curNumber']],[1,1]]])
Z([a,z[49][1],[[6],[[7],[3,'curNumberStatus']],[1,2]]])
Z([a,[[6],[[7],[3,'curNumber']],[1,2]]])
Z([a,z[49][1],[[6],[[7],[3,'curNumberStatus']],[1,3]]])
Z([a,[[6],[[7],[3,'curNumber']],[1,3]]])
Z(z[9])
Z(z[45])
Z([3,'livingbody-action-pre'])
Z([3,'准备做动作...'])
Z([3,'livingbody-action-hint'])
Z([a,[[7],[3,'livingbodyActionText']]])
Z([3,'livingbody-silent'])
Z([3,'livingbody-silent-view'])
Z(z[45])
Z([3,'livingbody-silent-prepare'])
Z([3,'准备录制'])
Z([3,'livingbody-silent-hintone'])
Z([3,'录制中'])
Z([3,'livingbody-silent-hinttwo'])
Z([a,[[7],[3,'livingbodySilentText']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowProcess']],[[2,'!'],[[7],[3,'isShowGuide']]]],[[2,'!'],[[7],[3,'isShowCamera']]]])
Z([3,'livingbody-process'])
Z([3,'scan'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/loadding-white.gif'])
Z([3,'livingbody-process-m'])
Z([3,'#cbcbcb'])
Z([3,'#2473e9'])
Z([[7],[3,'uploadProcess']])
Z([3,'6'])
Z([3,'livingbody-process-title'])
Z([3,'系统识别中...'])
Z(z[25])
Z(z[26])
Z([[7],[3,'isShowDialog']])
Z(z[22])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmBackgroundColor']])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmBorder']])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmColor']])
Z([3,'我知道了'])
Z([[6],[[7],[3,'dialogConfig']],[3,'dialogBgColor']])
Z([1,0.8])
Z([1,false])
Z([3,'transparent'])
Z([3,'视频录制规范'])
Z([[6],[[7],[3,'dialogConfig']],[3,'titleColor']])
Z([3,'livingbody-dialog-bg'])
Z([3,'widthFix'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/v1videohint.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_11=true;
var x=['./verify_mpsdk/components/flow/Livingbody/livingbody.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_11_1()
var o8E=_mz(z,'view',['class',0,'hoverClass',1,'hoverStopPropagation',1],[],e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,3,e,s,gg)){l9E.wxVkey=1
var bCF=_n('view')
var xEF=_n('view')
_rz(z,xEF,'class',4,e,s,gg)
var oFF=_oz(z,5,e,s,gg)
_(xEF,oFF)
_(bCF,xEF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,6,e,s,gg)){oDF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',7,e,s,gg)
var cHF=_n('image')
_rz(z,cHF,'src',8,e,s,gg)
_(fGF,cHF)
_(oDF,fGF)
}
else if(_oz(z,9,e,s,gg)){oDF.wxVkey=2
var hIF=_n('view')
_rz(z,hIF,'class',10,e,s,gg)
var oJF=_n('image')
_rz(z,oJF,'src',11,e,s,gg)
_(hIF,oJF)
_(oDF,hIF)
}
else{oDF.wxVkey=3
var cKF=_n('view')
_rz(z,cKF,'class',12,e,s,gg)
var oLF=_n('image')
_rz(z,oLF,'src',13,e,s,gg)
_(cKF,oLF)
_(oDF,cKF)
}
var lMF=_n('view')
_rz(z,lMF,'class',14,e,s,gg)
var aNF=_mz(z,'button',['bindtap',15,'class',1,'disabled',2,'hoverClass',3,'type',4],[],e,s,gg)
var tOF=_oz(z,20,e,s,gg)
_(aNF,tOF)
_(lMF,aNF)
_(bCF,lMF)
var ePF=_n('view')
_rz(z,ePF,'class',21,e,s,gg)
var bQF=_mz(z,'text',['bindtap',22,'style',1],[],e,s,gg)
var oRF=_oz(z,24,e,s,gg)
_(bQF,oRF)
_(ePF,bQF)
_(bCF,ePF)
var xSF=_n('view')
_rz(z,xSF,'class',25,e,s,gg)
var oTF=_n('slot')
_rz(z,oTF,'name',26,e,s,gg)
_(xSF,oTF)
_(bCF,xSF)
oDF.wxXCkey=1
_(l9E,bCF)
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,27,e,s,gg)){a0E.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'style',28,e,s,gg)
var cVF=_mz(z,'camera',['binderror',29,'bindinitdone',1,'bindstop',2,'class',3,'devicePosition',4,'flash',5,'style',6],[],e,s,gg)
var oXF=_n('cover-view')
_rz(z,oXF,'class',36,e,s,gg)
var cYF=_n('cover-view')
_rz(z,cYF,'class',37,e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,38,e,s,gg)){oZF.wxVkey=1
var l1F=_n('cover-view')
_rz(z,l1F,'class',39,e,s,gg)
var a2F=_oz(z,40,e,s,gg)
_(l1F,a2F)
_(oZF,l1F)
}
oZF.wxXCkey=1
_(oXF,cYF)
var t3F=_n('cover-view')
var e4F=_oz(z,41,e,s,gg)
_(t3F,e4F)
_(oXF,t3F)
_(cVF,oXF)
var b5F=_mz(z,'cover-image',['class',42,'src',1],[],e,s,gg)
_(cVF,b5F)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,44,e,s,gg)){hWF.wxVkey=1
var o6F=_v()
_(hWF,o6F)
if(_oz(z,45,e,s,gg)){o6F.wxVkey=1
var x7F=_n('cover-view')
_rz(z,x7F,'class',46,e,s,gg)
var o8F=_oz(z,47,e,s,gg)
_(x7F,o8F)
_(o6F,x7F)
}
else{o6F.wxVkey=2
var f9F=_n('cover-view')
_rz(z,f9F,'class',48,e,s,gg)
var c0F=_n('cover-view')
_rz(z,c0F,'class',49,e,s,gg)
var hAG=_oz(z,50,e,s,gg)
_(c0F,hAG)
_(f9F,c0F)
var oBG=_n('cover-view')
_rz(z,oBG,'class',51,e,s,gg)
var cCG=_oz(z,52,e,s,gg)
_(oBG,cCG)
_(f9F,oBG)
var oDG=_n('cover-view')
_rz(z,oDG,'class',53,e,s,gg)
var lEG=_oz(z,54,e,s,gg)
_(oDG,lEG)
_(f9F,oDG)
var aFG=_n('cover-view')
_rz(z,aFG,'class',55,e,s,gg)
var tGG=_oz(z,56,e,s,gg)
_(aFG,tGG)
_(f9F,aFG)
_(o6F,f9F)
}
o6F.wxXCkey=1
}
else if(_oz(z,57,e,s,gg)){hWF.wxVkey=2
var eHG=_v()
_(hWF,eHG)
if(_oz(z,58,e,s,gg)){eHG.wxVkey=1
var bIG=_n('cover-view')
_rz(z,bIG,'class',59,e,s,gg)
var oJG=_oz(z,60,e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
}
else{eHG.wxVkey=2
var xKG=_n('cover-view')
_rz(z,xKG,'class',61,e,s,gg)
var oLG=_oz(z,62,e,s,gg)
_(xKG,oLG)
_(eHG,xKG)
}
eHG.wxXCkey=1
}
else{hWF.wxVkey=3
var fMG=_n('cover-view')
_rz(z,fMG,'class',63,e,s,gg)
var cNG=_n('cover-view')
_rz(z,cNG,'class',64,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,65,e,s,gg)){hOG.wxVkey=1
var oPG=_n('cover-view')
_rz(z,oPG,'class',66,e,s,gg)
var cQG=_oz(z,67,e,s,gg)
_(oPG,cQG)
_(hOG,oPG)
}
else{hOG.wxVkey=2
var oRG=_n('cover-view')
_rz(z,oRG,'class',68,e,s,gg)
var lSG=_oz(z,69,e,s,gg)
_(oRG,lSG)
_(hOG,oRG)
var aTG=_n('cover-view')
_rz(z,aTG,'class',70,e,s,gg)
var tUG=_oz(z,71,e,s,gg)
_(aTG,tUG)
_(hOG,aTG)
}
hOG.wxXCkey=1
_(fMG,cNG)
_(hWF,fMG)
}
hWF.wxXCkey=1
_(fUF,cVF)
_(a0E,fUF)
}
var tAF=_v()
_(o8E,tAF)
if(_oz(z,72,e,s,gg)){tAF.wxVkey=1
var eVG=_n('view')
_rz(z,eVG,'class',73,e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',74,e,s,gg)
var oXG=_n('image')
_rz(z,oXG,'src',75,e,s,gg)
_(bWG,oXG)
_(eVG,bWG)
var xYG=_n('view')
_rz(z,xYG,'class',76,e,s,gg)
var oZG=_mz(z,'progress',['backgroundColor',77,'color',1,'percent',2,'strokeWidth',3],[],e,s,gg)
_(xYG,oZG)
_(eVG,xYG)
var f1G=_n('view')
_rz(z,f1G,'class',81,e,s,gg)
var c2G=_oz(z,82,e,s,gg)
_(f1G,c2G)
_(eVG,f1G)
var h3G=_n('view')
_rz(z,h3G,'class',83,e,s,gg)
var o4G=_n('slot')
_rz(z,o4G,'name',84,e,s,gg)
_(h3G,o4G)
_(eVG,h3G)
_(tAF,eVG)
}
var eBF=_v()
_(o8E,eBF)
if(_oz(z,85,e,s,gg)){eBF.wxVkey=1
var c5G=_mz(z,'dialog',['bindconfirm',86,'confirmBackgroundColor',1,'confirmBorder',2,'confirmColor',3,'confirmText',4,'dialogBgColor',5,'opacity',6,'showCancel',7,'theme',8,'title',9,'titleColor',10],[],e,s,gg)
var o6G=_n('view')
_rz(z,o6G,'class',97,e,s,gg)
var l7G=_mz(z,'image',['mode',98,'src',1],[],e,s,gg)
_(o6G,l7G)
_(c5G,o6G)
_(eBF,c5G)
}
l9E.wxXCkey=1
a0E.wxXCkey=1
tAF.wxXCkey=1
eBF.wxXCkey=1
eBF.wxXCkey=3
_(r,o8E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Livingbody/livingbody.wxml'] = [$gwx0_XC_11, './verify_mpsdk/components/flow/Livingbody/livingbody.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Livingbody/livingbody.wxml'] = $gwx0_XC_11( './verify_mpsdk/components/flow/Livingbody/livingbody.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Livingbody/livingbody.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"livingbody-guide-title{font-size:",[0,35],";margin:",[0,50]," 0 ",[0,60],";text-align:center;width:100%}\n.",[1],"livingbody-guide-imgview{margin-bottom:",[0,50],";text-align:center;width:100%}\n.",[1],"livingbody-guide-imgview wx-image{height:",[0,560],";width:",[0,398],"}\n.",[1],"livingbody-guide-btnview{margin:0 auto;width:100%}\n.",[1],"livingbody-guide-btnview wx-button{margin:",[0,30]," ",[0,30]," ",[0,10],"}\n.",[1],"livingbody-guide-showdialog{color:#007fff;font-size:",[0,28],";margin-top:",[0,26],";text-align:center;width:100%}\n.",[1],"livingbody-dialog-main{background:0 0;max-width:",[0,1000],"}\n.",[1],"livingbody-dialog-title{color:#fff;margin-bottom:",[0,30],";padding:",[0,15]," 0}\n.",[1],"livingbody-dialog-bg{display:block;margin-bottom:",[0,30],";padding:0 auto}\n.",[1],"livingbody-dialog-bg wx-image{max-height:calc(100vh - ",[0,500],");width:100%}\n.",[1],"livingbody-dialog-bg wx-button{border-color:#fff;color:#fff;font-size:",[0,36],";margin:",[0,50]," auto;width:",[0,555],"}\n.",[1],"lvingbody-number-text{color:#fff;display:inline-block;line-height:1em;width:",[0,120],"}\n.",[1],"livingbody-number-hint{bottom:",[0,550],";font-size:",[0,120],"}\n.",[1],"livingbody-action-hint,.",[1],"livingbody-number-hint{color:#2574ea;display:inline-block;line-height:1em;position:absolute;text-align:center;width:100%}\n.",[1],"livingbody-action-hint{bottom:",[0,580],";font-size:",[0,92],";height:",[0,100],"}\n.",[1],"livingbody-number-pre{bottom:",[0,535],"}\n.",[1],"livingbody-action-pre,.",[1],"livingbody-number-pre{color:#2574ea;font-size:",[0,92],";position:absolute;text-align:center;width:100%}\n.",[1],"livingbody-action-pre{bottom:",[0,550],"}\n.",[1],"livingbody-bg{bottom:0;height:auto;z-index:999}\n.",[1],"livingbody-bg,.",[1],"livingbody-title{left:0;position:absolute;width:100%}\n.",[1],"livingbody-title{-webkit-align-items:center;align-items:center;background:#fff;color:#2574ea;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,52],";-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,40],";top:0;z-index:1000}\n.",[1],"livingbody-silent{bottom:",[0,40],";position:absolute;text-align:center;width:100%}\n.",[1],"livingbody-silent-view{background:rgba(0,0,0,.5);border-radius:",[0,100],";color:#fff;font-size:",[0,44],";height:",[0,72],";margin:0 auto;width:",[0,244],"}\n.",[1],"livingbody-silent-hintone,.",[1],"livingbody-silent-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"livingbody-silent-hintone{font-size:",[0,38],";letter-spacing:",[0,2],";margin:0 ",[0,4]," 0 ",[0,44],"}\n.",[1],"livingbody-silent-hinttwo{margin-left:",[0,4],"}\n.",[1],"livingbody-silent-hinttwo,.",[1],"livingbody-silent-prepare{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"livingbody-silent-prepare{margin-left:",[0,32],"}\n.",[1],"verifyCurrentNumber{color:#2574ea}\n.",[1],"livingbody-process .",[1],"scan{margin:",[0,160]," auto ",[0,150],";position:relative}\n.",[1],"livingbody-process .",[1],"scan,.",[1],"livingbody-process .",[1],"scan wx-image{height:",[0,250],";width:",[0,210],"}\n.",[1],"livingbody-process-m{width:100%}\n.",[1],"livingbody-process-m wx-progress{border:",[0,2]," solid #fff;border-radius:",[0,20],";margin:0 auto;width:",[0,450],"}\n.",[1],"livingbody-process-title{font-size:",[0,34],";margin-top:",[0,40],";text-align:center;width:100%}\n.",[1],"livingbody-risk-tip{color:#999;padding:",[0,20]," ",[0,30],";z-index:10000}\n.",[1],"large .",[1],"livingbody-bg{bottom:",[0,200],"}\n.",[1],"large .",[1],"livingbody-title{bottom:",[0,1155],"}\n.",[1],"large .",[1],"livingbody-action-pre{bottom:",[0,750],"}\n.",[1],"large .",[1],"livingbody-action-hint{bottom:",[0,780],"}\n.",[1],"large .",[1],"livingbody-number-pre{bottom:",[0,735],"}\n.",[1],"large .",[1],"livingbody-number-hint{bottom:",[0,750],"}\n.",[1],"horizontal .",[1],"livingbody-bg{bottom:-10%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/Livingbody/livingbody.wxss:1:3904)",{path:"./verify_mpsdk/components/flow/Livingbody/livingbody.wxss"});
}$gwx0_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_12 || [];
function gz$gwx0_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'verify-white-bg '],[[7],[3,'theme']],[3,' '],[[7],[3,'themeLayout']]])
Z([[2,'!'],[[7],[3,'isShowTakePhoto']]])
Z([3,'ocr-risk-tip'])
Z([3,'default'])
Z([[2,'==='],[[7],[3,'ocrType']],[1,'NFC']])
Z([3,'handleNfcFail'])
Z([3,'handleNfcNext'])
Z([[7],[3,'cmsConfig']])
Z([3,'ocr-flow'])
Z(z[0][2])
Z([[7],[3,'token']])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']])
Z([[9],[[8],'riskTip',[[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']]],[[8],'isCoverView',[1,true]]])
Z([3,'riskTip'])
Z([[2,'==='],[[7],[3,'ocrType']],[1,'OCR']])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isManualInput']]],[[2,'!'],[[7],[3,'isShowTakePhoto']]]])
Z([3,'width:80%;margin: 0 auto;'])
Z([[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isSupportHmt']])
Z([3,'ocr_hmt_container'])
Z([3,'ocrChooseIdcardType'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'idCardType']],[1,'idcard']],[1,'ocr_hmt_item active'],[1,'ocr_hmt_item']])
Z([3,'idcard'])
Z([3,'ocr_hmt_item_text'])
Z([3,'居民身份证'])
Z(z[19])
Z([[2,'?:'],[[2,'=='],[[7],[3,'idCardType']],[1,'hmt']],[1,'ocr_hmt_item active'],[1,'ocr_hmt_item']])
Z([3,'hmt'])
Z(z[22])
Z([3,'港澳台居住证'])
Z([3,'ocr-top'])
Z([3,'ocr-top-content'])
Z([[2,'!'],[[7],[3,'isShowFrontResult']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idcardPhotoNative.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idcardPhoto.png']])
Z([[7],[3,'isShowFrontResult']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idcardSucNative.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idcardSuc.png']])
Z(z[31])
Z([3,'ocr-startbtn'])
Z([3,'ocrStartTakePhoto'])
Z([3,'common-btn'])
Z([3,'0'])
Z([3,'common-btn-hover'])
Z([3,'primary'])
Z([3,'上传人像面'])
Z(z[33])
Z([3,'ocr-reStartbtn'])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z([3,'重新上传'])
Z([[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'backend']])
Z(z[30])
Z([[2,'!'],[[7],[3,'isShowBackResult']]])
Z([[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'idCardType']],[1,'hmt']],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isSupportHmt']]],[[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-hmtCardBackNative2.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-hmtCardBack2.png']],[[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idCardBackNative2.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idCardBack2.png']]])
Z([[7],[3,'isShowBackResult']])
Z([[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'idCardType']],[1,'hmt']],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isSupportHmt']]],[[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-hmtCardSucNative2.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-hmtCardSuc2.png']],[[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idCardbackSucNative2.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-idCardbackSuc2.png']]])
Z(z[53])
Z(z[36])
Z(z[37])
Z(z[38])
Z([3,'1'])
Z(z[40])
Z(z[41])
Z([3,'上传国徽面'])
Z(z[55])
Z(z[44])
Z(z[37])
Z(z[38])
Z(z[61])
Z(z[40])
Z(z[41])
Z(z[50])
Z(z[33])
Z([3,'margin-top: 40rpx'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdnameAllowEdit']]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdnumberAllowEdit']]]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdaddressAllowEdit']]]])
Z([3,'ocr-result-tip'])
Z([3,'请确认您的信息'])
Z(z[76])
Z(z[77])
Z(z[29])
Z([3,'ocr-top-phone'])
Z([3,'ocr-input-title'])
Z([3,'姓名'])
Z([3,'ocr-ts-input'])
Z([3,'idnameInputChanged'])
Z([[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdnameAllowEdit']]])
Z([3,'text'])
Z([[7],[3,'idname']])
Z(z[81])
Z(z[82])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'idCardType']],[1,'hmt']],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isSupportHmt']]],[1,'居住证号'],[1,'身份证号']]])
Z(z[84])
Z([3,'idcardInputChanged'])
Z([[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdnumberAllowEdit']]])
Z([3,'18'])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'enableForeignIdCard']],[1,'text'],[1,'idcard']])
Z([[7],[3,'idcard']])
Z([[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isAddress']])
Z(z[81])
Z(z[82])
Z([3,'住址'])
Z(z[84])
Z([3,'padding:16rpx 0'])
Z([3,'true'])
Z([3,'idaddressInputChanged'])
Z([[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isIdaddressAllowEdit']]])
Z(z[104])
Z([3,'line-height:1.5em;min-height:1.5em;max-height:4.5em;width:100%;'])
Z(z[87])
Z([[7],[3,'idaddress']])
Z([3,'hint-error'])
Z([a,[[7],[3,'hintErrorResult']]])
Z([3,'ocr-footer'])
Z([3,'ocr-btn ocr-footer-content'])
Z([3,'ocrInputGoNext'])
Z(z[38])
Z([[7],[3,'isForbiddenResultBtn']])
Z(z[40])
Z(z[41])
Z([3,'信息无误，下一步'])
Z([3,'placeholder-view'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isManualInput']],[[2,'!'],[[7],[3,'isShowTakePhoto']]]])
Z(z[16])
Z(z[29])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[104])
Z(z[87])
Z(z[88])
Z([[2,'!'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isHideTakePhoto']]])
Z(z[37])
Z([3,'ocr-ts-btn color'])
Z(z[39])
Z([3,'font-size:17px;margin-right:5px;'])
Z([3,'svg_icon-inner'])
Z(z[81])
Z(z[82])
Z([a,z[91][1]])
Z(z[84])
Z(z[93])
Z(z[95])
Z(z[96])
Z(z[97])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'ocr']],[3,'isAddress']],[[7],[3,'isShowFrontResult']]])
Z([3,'ocr-top-phone ocr-result-sec'])
Z(z[82])
Z(z[101])
Z(z[84])
Z(z[103])
Z(z[104])
Z(z[105])
Z(z[104])
Z(z[108])
Z(z[87])
Z(z[110])
Z(z[111])
Z([a,z[112][1]])
Z([3,'ocr-btn'])
Z(z[115])
Z(z[38])
Z(z[117])
Z(z[40])
Z(z[41])
Z(z[120])
Z([[7],[3,'isShowTakePhoto']])
Z([3,'verify-absolute-bg'])
Z(z[169])
Z([3,'display: flex;justify-content: center;'])
Z([[2,'!'],[[7],[3,'isShowPhotoPreView']]])
Z([3,'ocrCameraError'])
Z([3,'ocrCameraDone'])
Z([3,'verify-ocr-frameArea zIndex-100'])
Z([3,'back'])
Z([3,'off'])
Z([3,'zIndex-100 verify-ocr-title'])
Z([3,'zIndex-100 photo-risk-tip'])
Z([3,'cover'])
Z([3,'zIndex-100'])
Z([3,'font-size: 16px;margin-bottom:16rpx'])
Z([a,[[7],[3,'ocrTitle']]])
Z(z[181])
Z([3,'font-size: 12px;'])
Z([3,'请将身份证完整无遮挡地置于取景框内'])
Z([3,'ocr-back-frameArea'])
Z([3,'vof-bg zIndex-100'])
Z([3,'full-weight-height'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/shibiebgNative.png'],[1,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/shibiebg.png']])
Z([[7],[3,'isFrontIdCard']])
Z(z[181])
Z([3,'margin-top:80rpx;margin-left:350rpx;'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-person.png'])
Z([3,'width:254rpx;height:285rpx;'])
Z([[2,'!'],[[7],[3,'isFrontIdCard']]])
Z(z[181])
Z([3,'margin-top:38rpx;margin-left:36rpx;'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-emblem.png'])
Z([3,'width:179rpx;height:184rpx;'])
Z([3,'zIndex-100 verify-ocr-pre'])
Z(z[172])
Z([3,'verify-ocr-tools'])
Z([3,'vot-middle'])
Z([3,'takePhotoWithCamera'])
Z([3,'https://faceid-h5-1254418846.cos.ap-guangzhou.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-photoButton.png'])
Z([[7],[3,'showOcrErrorMsg']])
Z(z[37])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmColor']])
Z([3,'重新拍摄'])
Z([1,false])
Z([[6],[[7],[3,'err']],[3,'ErrorMsg']])
Z([[2,'==='],[[6],[[7],[3,'err']],[3,'ErrorCode']],[1,303]])
Z([3,'weui-dialog__hd'])
Z([3,'margin-bottom:0'])
Z([3,'weui-dialog__tip'])
Z([3,'请保证证件照片清晰文字可辨，避免照片不全、遮挡、反光'])
Z([3,'weui-dialog__imgTop_content'])
Z([3,'display:flex; justify-content: center;margin:30rpx 0;'])
Z([3,'weui-dialog__imgTop_container'])
Z([3,'weui-dialog__imgTop'])
Z([3,'scaleToFill'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-fail-part.png'])
Z([3,'weui-dialog__imgTip'])
Z([3,'weui-dialog__imgFail'])
Z(z[216])
Z([3,'不全'])
Z(z[220])
Z(z[221])
Z(z[222])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-fail-cover.png'])
Z(z[224])
Z(z[225])
Z(z[216])
Z([3,'遮挡'])
Z(z[220])
Z(z[221])
Z(z[222])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-update/ocr-fail-reflect.png'])
Z(z[224])
Z(z[225])
Z(z[216])
Z([3,'反光'])
Z([[7],[3,'showErrorMsg']])
Z([3,'switchDialog'])
Z(z[209])
Z([3,'我知道了'])
Z(z[211])
Z([1,true])
Z(z[212])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'OCR识别失败']],[[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'证件日期识别失败']]])
Z(z[214])
Z(z[215])
Z([[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'OCR识别失败']])
Z([3,'color:#989898;'])
Z([3,'请根据规范重新拍摄'])
Z([[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'证件日期识别失败']])
Z(z[255])
Z([3,'请按规范重新拍摄'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-fail.png'])
Z([3,'width:100%;height:150px;margin:50rpx 0;'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_12=true;
var x=['./verify_mpsdk/components/flow/Ocr/ocr.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_12_1()
var t9G=_n('view')
_rz(z,t9G,'class',0,e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,1,e,s,gg)){e0G.wxVkey=1
var cFH=_n('view')
_rz(z,cFH,'class',2,e,s,gg)
var hGH=_n('slot')
_rz(z,hGH,'name',3,e,s,gg)
_(cFH,hGH)
_(e0G,cFH)
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,4,e,s,gg)){bAH.wxVkey=1
var oHH=_mz(z,'verify-nfc',['bind:fail',5,'bind:success',1,'cmsConfig',2,'id',3,'theme',4,'token',5],[],e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,11,e,s,gg)){cIH.wxVkey=1
var oJH=_v()
_(cIH,oJH)
var lKH=_oz(z,13,e,s,gg)
var aLH=_gd(x[0],lKH,e_,d_)
if(aLH){
var tMH=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oJH.wxXCkey=3
aLH(tMH,tMH,oJH,gg)
gg.f=cur_globalf
}
else _w(lKH,x[0],1,335)
}
cIH.wxXCkey=1
_(bAH,oHH)
}
var oBH=_v()
_(t9G,oBH)
if(_oz(z,14,e,s,gg)){oBH.wxVkey=1
var eNH=_v()
_(oBH,eNH)
if(_oz(z,15,e,s,gg)){eNH.wxVkey=1
var oPH=_n('view')
_rz(z,oPH,'style',16,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,17,e,s,gg)){xQH.wxVkey=1
var fSH=_n('view')
_rz(z,fSH,'class',18,e,s,gg)
var cTH=_mz(z,'view',['bindtap',19,'class',1,'data-type',2],[],e,s,gg)
var hUH=_n('text')
_rz(z,hUH,'class',22,e,s,gg)
var oVH=_oz(z,23,e,s,gg)
_(hUH,oVH)
_(cTH,hUH)
_(fSH,cTH)
var cWH=_mz(z,'view',['bindtap',24,'class',1,'data-type',2],[],e,s,gg)
var oXH=_n('text')
_rz(z,oXH,'class',27,e,s,gg)
var lYH=_oz(z,28,e,s,gg)
_(oXH,lYH)
_(cWH,oXH)
_(fSH,cWH)
_(xQH,fSH)
}
var aZH=_n('view')
_rz(z,aZH,'class',29,e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',30,e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,31,e,s,gg)){b3H.wxVkey=1
var f7H=_n('image')
_rz(z,f7H,'src',32,e,s,gg)
_(b3H,f7H)
}
var o4H=_v()
_(e2H,o4H)
if(_oz(z,33,e,s,gg)){o4H.wxVkey=1
var c8H=_n('image')
_rz(z,c8H,'src',34,e,s,gg)
_(o4H,c8H)
}
var x5H=_v()
_(e2H,x5H)
if(_oz(z,35,e,s,gg)){x5H.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',36,e,s,gg)
var o0H=_mz(z,'button',['bindtap',37,'class',1,'data-type',2,'hoverClass',3,'type',4],[],e,s,gg)
var cAI=_oz(z,42,e,s,gg)
_(o0H,cAI)
_(h9H,o0H)
_(x5H,h9H)
}
var o6H=_v()
_(e2H,o6H)
if(_oz(z,43,e,s,gg)){o6H.wxVkey=1
var oBI=_n('view')
_rz(z,oBI,'class',44,e,s,gg)
var lCI=_mz(z,'button',['bindtap',45,'class',1,'data-type',2,'hoverClass',3,'type',4],[],e,s,gg)
var aDI=_oz(z,50,e,s,gg)
_(lCI,aDI)
_(oBI,lCI)
_(o6H,oBI)
}
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
_(aZH,e2H)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,51,e,s,gg)){t1H.wxVkey=1
var tEI=_n('view')
_rz(z,tEI,'class',52,e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,53,e,s,gg)){eFI.wxVkey=1
var oJI=_n('image')
_rz(z,oJI,'src',54,e,s,gg)
_(eFI,oJI)
}
var bGI=_v()
_(tEI,bGI)
if(_oz(z,55,e,s,gg)){bGI.wxVkey=1
var fKI=_n('image')
_rz(z,fKI,'src',56,e,s,gg)
_(bGI,fKI)
}
var oHI=_v()
_(tEI,oHI)
if(_oz(z,57,e,s,gg)){oHI.wxVkey=1
var cLI=_n('view')
_rz(z,cLI,'class',58,e,s,gg)
var hMI=_mz(z,'button',['bindtap',59,'class',1,'data-type',2,'hoverClass',3,'type',4],[],e,s,gg)
var oNI=_oz(z,64,e,s,gg)
_(hMI,oNI)
_(cLI,hMI)
_(oHI,cLI)
}
var xII=_v()
_(tEI,xII)
if(_oz(z,65,e,s,gg)){xII.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',66,e,s,gg)
var oPI=_mz(z,'button',['bindtap',67,'class',1,'data-type',2,'hoverClass',3,'type',4],[],e,s,gg)
var lQI=_oz(z,72,e,s,gg)
_(oPI,lQI)
_(cOI,oPI)
_(xII,cOI)
}
eFI.wxXCkey=1
bGI.wxXCkey=1
oHI.wxXCkey=1
xII.wxXCkey=1
_(t1H,tEI)
}
t1H.wxXCkey=1
_(oPH,aZH)
var oRH=_v()
_(oPH,oRH)
if(_oz(z,73,e,s,gg)){oRH.wxVkey=1
var aRI=_n('view')
_rz(z,aRI,'style',74,e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,75,e,s,gg)){tSI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',76,e,s,gg)
var oVI=_oz(z,77,e,s,gg)
_(bUI,oVI)
_(tSI,bUI)
}
else{tSI.wxVkey=2
var xWI=_n('view')
var oXI=_n('view')
_rz(z,oXI,'class',78,e,s,gg)
var fYI=_oz(z,79,e,s,gg)
_(oXI,fYI)
_(xWI,oXI)
_(tSI,xWI)
}
var cZI=_n('view')
_rz(z,cZI,'class',80,e,s,gg)
var h1I=_n('view')
_rz(z,h1I,'class',81,e,s,gg)
var o2I=_n('view')
_rz(z,o2I,'class',82,e,s,gg)
var c3I=_oz(z,83,e,s,gg)
_(o2I,c3I)
_(h1I,o2I)
var o4I=_n('view')
_rz(z,o4I,'class',84,e,s,gg)
var l5I=_mz(z,'input',['bindinput',85,'disabled',1,'type',2,'value',3],[],e,s,gg)
_(o4I,l5I)
_(h1I,o4I)
_(cZI,h1I)
var a6I=_n('view')
_rz(z,a6I,'class',89,e,s,gg)
var t7I=_n('view')
_rz(z,t7I,'class',90,e,s,gg)
var e8I=_oz(z,91,e,s,gg)
_(t7I,e8I)
_(a6I,t7I)
var b9I=_n('view')
_rz(z,b9I,'class',92,e,s,gg)
var o0I=_mz(z,'input',['bindinput',93,'disabled',1,'maxlength',2,'type',3,'value',4],[],e,s,gg)
_(b9I,o0I)
_(a6I,b9I)
_(cZI,a6I)
_(aRI,cZI)
var eTI=_v()
_(aRI,eTI)
if(_oz(z,98,e,s,gg)){eTI.wxVkey=1
var xAJ=_n('view')
_rz(z,xAJ,'class',99,e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',100,e,s,gg)
var fCJ=_oz(z,101,e,s,gg)
_(oBJ,fCJ)
_(xAJ,oBJ)
var cDJ=_mz(z,'view',['class',102,'style',1],[],e,s,gg)
var hEJ=_mz(z,'textarea',['autoHeight',104,'bindinput',1,'disabled',2,'fixed',3,'style',4,'type',5,'value',6],[],e,s,gg)
_(cDJ,hEJ)
_(xAJ,cDJ)
_(eTI,xAJ)
}
var oFJ=_n('view')
_rz(z,oFJ,'class',111,e,s,gg)
var cGJ=_oz(z,112,e,s,gg)
_(oFJ,cGJ)
_(aRI,oFJ)
tSI.wxXCkey=1
eTI.wxXCkey=1
_(oRH,aRI)
}
var oHJ=_n('view')
_rz(z,oHJ,'class',113,e,s,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',114,e,s,gg)
var aJJ=_mz(z,'button',['bindtap',115,'class',1,'disabled',2,'hoverClass',3,'type',4],[],e,s,gg)
var tKJ=_oz(z,120,e,s,gg)
_(aJJ,tKJ)
_(lIJ,aJJ)
_(oHJ,lIJ)
_(oPH,oHJ)
var eLJ=_n('view')
_rz(z,eLJ,'class',121,e,s,gg)
_(oPH,eLJ)
xQH.wxXCkey=1
oRH.wxXCkey=1
_(eNH,oPH)
}
var bOH=_v()
_(oBH,bOH)
if(_oz(z,122,e,s,gg)){bOH.wxVkey=1
var bMJ=_n('view')
_rz(z,bMJ,'style',123,e,s,gg)
var xOJ=_n('view')
_rz(z,xOJ,'class',124,e,s,gg)
var oPJ=_n('view')
_rz(z,oPJ,'class',125,e,s,gg)
var cRJ=_n('view')
_rz(z,cRJ,'class',126,e,s,gg)
var hSJ=_oz(z,127,e,s,gg)
_(cRJ,hSJ)
_(oPJ,cRJ)
var oTJ=_n('view')
_rz(z,oTJ,'class',128,e,s,gg)
var cUJ=_mz(z,'input',['bindinput',129,'focus',1,'type',2,'value',3],[],e,s,gg)
_(oTJ,cUJ)
_(oPJ,oTJ)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,133,e,s,gg)){fQJ.wxVkey=1
var oVJ=_mz(z,'view',['bindtap',134,'class',1,'data-type',2,'style',3],[],e,s,gg)
var lWJ=_n('view')
_rz(z,lWJ,'class',138,e,s,gg)
_(oVJ,lWJ)
_(fQJ,oVJ)
}
fQJ.wxXCkey=1
_(xOJ,oPJ)
var aXJ=_n('view')
_rz(z,aXJ,'class',139,e,s,gg)
var tYJ=_n('view')
_rz(z,tYJ,'class',140,e,s,gg)
var eZJ=_oz(z,141,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
var b1J=_n('view')
_rz(z,b1J,'class',142,e,s,gg)
var o2J=_mz(z,'input',['bindinput',143,'maxlength',1,'type',2,'value',3],[],e,s,gg)
_(b1J,o2J)
_(aXJ,b1J)
_(xOJ,aXJ)
_(bMJ,xOJ)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,147,e,s,gg)){oNJ.wxVkey=1
var x3J=_n('view')
_rz(z,x3J,'class',148,e,s,gg)
var o4J=_n('view')
_rz(z,o4J,'class',149,e,s,gg)
var f5J=_oz(z,150,e,s,gg)
_(o4J,f5J)
_(x3J,o4J)
var c6J=_mz(z,'view',['class',151,'style',1],[],e,s,gg)
var h7J=_mz(z,'textarea',['autoHeight',153,'bindinput',1,'fixed',2,'style',3,'type',4,'value',5],[],e,s,gg)
_(c6J,h7J)
_(x3J,c6J)
_(oNJ,x3J)
}
var o8J=_n('view')
_rz(z,o8J,'class',159,e,s,gg)
var c9J=_oz(z,160,e,s,gg)
_(o8J,c9J)
_(bMJ,o8J)
var o0J=_n('view')
_rz(z,o0J,'class',161,e,s,gg)
var lAK=_mz(z,'button',['bindtap',162,'class',1,'disabled',2,'hoverClass',3,'type',4],[],e,s,gg)
var aBK=_oz(z,167,e,s,gg)
_(lAK,aBK)
_(o0J,lAK)
_(bMJ,o0J)
oNJ.wxXCkey=1
_(bOH,bMJ)
}
eNH.wxXCkey=1
bOH.wxXCkey=1
}
var xCH=_v()
_(t9G,xCH)
if(_oz(z,168,e,s,gg)){xCH.wxVkey=1
var tCK=_n('view')
_rz(z,tCK,'class',169,e,s,gg)
var eDK=_mz(z,'view',['class',170,'style',1],[],e,s,gg)
var bEK=_v()
_(eDK,bEK)
if(_oz(z,172,e,s,gg)){bEK.wxVkey=1
var oFK=_mz(z,'camera',['binderror',173,'bindinitdone',1,'class',2,'devicePosition',3,'flash',4],[],e,s,gg)
var xGK=_n('cover-view')
_rz(z,xGK,'class',178,e,s,gg)
var oHK=_n('cover-view')
_rz(z,oHK,'class',179,e,s,gg)
var fIK=_n('slot')
_rz(z,fIK,'name',180,e,s,gg)
_(oHK,fIK)
_(xGK,oHK)
var cJK=_mz(z,'cover-view',['class',181,'style',1],[],e,s,gg)
var hKK=_oz(z,183,e,s,gg)
_(cJK,hKK)
_(xGK,cJK)
var oLK=_mz(z,'cover-view',['class',184,'style',1],[],e,s,gg)
var cMK=_oz(z,186,e,s,gg)
_(oLK,cMK)
_(xGK,oLK)
_(oFK,xGK)
var oNK=_n('cover-view')
_rz(z,oNK,'class',187,e,s,gg)
var tQK=_n('cover-view')
_rz(z,tQK,'class',188,e,s,gg)
var eRK=_mz(z,'cover-image',['class',189,'src',1],[],e,s,gg)
_(tQK,eRK)
_(oNK,tQK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,191,e,s,gg)){lOK.wxVkey=1
var bSK=_mz(z,'cover-view',['class',192,'style',1],[],e,s,gg)
var oTK=_mz(z,'cover-image',['src',194,'style',1],[],e,s,gg)
_(bSK,oTK)
_(lOK,bSK)
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,196,e,s,gg)){aPK.wxVkey=1
var xUK=_mz(z,'cover-view',['class',197,'style',1],[],e,s,gg)
var oVK=_mz(z,'cover-image',['src',199,'style',1],[],e,s,gg)
_(xUK,oVK)
_(aPK,xUK)
}
lOK.wxXCkey=1
aPK.wxXCkey=1
_(oFK,oNK)
var fWK=_n('cover-view')
_rz(z,fWK,'class',201,e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,202,e,s,gg)){cXK.wxVkey=1
var hYK=_n('cover-view')
_rz(z,hYK,'class',203,e,s,gg)
var oZK=_n('cover-view')
_rz(z,oZK,'class',204,e,s,gg)
var c1K=_mz(z,'cover-image',['bindtap',205,'src',1],[],e,s,gg)
_(oZK,c1K)
_(hYK,oZK)
_(cXK,hYK)
}
cXK.wxXCkey=1
_(oFK,fWK)
_(bEK,oFK)
}
bEK.wxXCkey=1
_(tCK,eDK)
_(xCH,tCK)
}
var oDH=_v()
_(t9G,oDH)
if(_oz(z,207,e,s,gg)){oDH.wxVkey=1
var o2K=_mz(z,'dialog',['bindconfirm',208,'confirmColor',1,'confirmText',2,'showCancel',3,'title',4],[],e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,213,e,s,gg)){l3K.wxVkey=1
var a4K=_mz(z,'view',['class',214,'style',1],[],e,s,gg)
var t5K=_n('view')
_rz(z,t5K,'class',216,e,s,gg)
var e6K=_oz(z,217,e,s,gg)
_(t5K,e6K)
_(a4K,t5K)
var b7K=_n('view')
var o8K=_mz(z,'view',['class',218,'style',1],[],e,s,gg)
var x9K=_n('view')
_rz(z,x9K,'class',220,e,s,gg)
var o0K=_mz(z,'image',['class',221,'mode',1,'src',2],[],e,s,gg)
_(x9K,o0K)
var fAL=_n('view')
_rz(z,fAL,'class',224,e,s,gg)
var cBL=_n('view')
_rz(z,cBL,'class',225,e,s,gg)
_(fAL,cBL)
var hCL=_n('view')
_rz(z,hCL,'class',226,e,s,gg)
var oDL=_oz(z,227,e,s,gg)
_(hCL,oDL)
_(fAL,hCL)
_(x9K,fAL)
_(o8K,x9K)
var cEL=_n('view')
_rz(z,cEL,'class',228,e,s,gg)
var oFL=_mz(z,'image',['class',229,'mode',1,'src',2],[],e,s,gg)
_(cEL,oFL)
var lGL=_n('view')
_rz(z,lGL,'class',232,e,s,gg)
var aHL=_n('view')
_rz(z,aHL,'class',233,e,s,gg)
_(lGL,aHL)
var tIL=_n('view')
_rz(z,tIL,'class',234,e,s,gg)
var eJL=_oz(z,235,e,s,gg)
_(tIL,eJL)
_(lGL,tIL)
_(cEL,lGL)
_(o8K,cEL)
var bKL=_n('view')
_rz(z,bKL,'class',236,e,s,gg)
var oLL=_mz(z,'image',['class',237,'mode',1,'src',2],[],e,s,gg)
_(bKL,oLL)
var xML=_n('view')
_rz(z,xML,'class',240,e,s,gg)
var oNL=_n('view')
_rz(z,oNL,'class',241,e,s,gg)
_(xML,oNL)
var fOL=_n('view')
_rz(z,fOL,'class',242,e,s,gg)
var cPL=_oz(z,243,e,s,gg)
_(fOL,cPL)
_(xML,fOL)
_(bKL,xML)
_(o8K,bKL)
_(b7K,o8K)
_(a4K,b7K)
_(l3K,a4K)
}
l3K.wxXCkey=1
_(oDH,o2K)
}
var fEH=_v()
_(t9G,fEH)
if(_oz(z,244,e,s,gg)){fEH.wxVkey=1
var hQL=_mz(z,'dialog',['bindconfirm',245,'confirmColor',1,'confirmText',2,'showCancel',3,'showHeaderIcon',4,'title',5],[],e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,251,e,s,gg)){oRL.wxVkey=1
var cSL=_mz(z,'view',['class',252,'style',1],[],e,s,gg)
var oTL=_n('view')
var lUL=_v()
_(oTL,lUL)
if(_oz(z,254,e,s,gg)){lUL.wxVkey=1
var tWL=_n('label')
_rz(z,tWL,'style',255,e,s,gg)
var eXL=_oz(z,256,e,s,gg)
_(tWL,eXL)
_(lUL,tWL)
}
var aVL=_v()
_(oTL,aVL)
if(_oz(z,257,e,s,gg)){aVL.wxVkey=1
var bYL=_n('label')
_rz(z,bYL,'style',258,e,s,gg)
var oZL=_oz(z,259,e,s,gg)
_(bYL,oZL)
_(aVL,bYL)
}
var x1L=_mz(z,'image',['src',260,'style',1],[],e,s,gg)
_(oTL,x1L)
lUL.wxXCkey=1
aVL.wxXCkey=1
_(cSL,oTL)
_(oRL,cSL)
}
oRL.wxXCkey=1
_(fEH,hQL)
}
e0G.wxXCkey=1
bAH.wxXCkey=1
bAH.wxXCkey=3
oBH.wxXCkey=1
xCH.wxXCkey=1
oDH.wxXCkey=1
oDH.wxXCkey=3
fEH.wxXCkey=1
fEH.wxXCkey=3
_(r,t9G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Ocr/ocr.wxml'] = [$gwx0_XC_12, './verify_mpsdk/components/flow/Ocr/ocr.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Ocr/ocr.wxml'] = $gwx0_XC_12( './verify_mpsdk/components/flow/Ocr/ocr.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Ocr/ocr.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"ocr-top{background:#fff;margin:0 auto}\n.",[1],"ocr-placeholder-view{height:",[0,220],";width:100%}\n.",[1],"ocr-top-content wx-image{height:75%;margin-left:",[0,6],";margin-right:",[0,24],";width:",[0,223],"}\n.",[1],"ocr-top-content{-webkit-align-items:center;align-items:center;border:",[0,2]," solid #e0e0e0;border-radius:",[0,16],";display:-webkit-flex;display:flex;height:",[0,188],";margin-bottom:",[0,16],";padding:0 ",[0,15],"}\n.",[1],"ocr-title{margin:",[0,50]," 0 ",[0,60],";text-align:center}\n.",[1],"ocr-text{margin-left:",[0,30],";text-align:center}\n.",[1],"ocr-text wx-image{height:",[0,50],";width:",[0,50],"}\n.",[1],"ocr-text .",[1],"text{display:block;font-size:",[0,28],";margin-bottom:",[0,10],"}\n.",[1],"ocr-reStartbtn wx-button,.",[1],"ocr-startbtn wx-button{border-radius:20px;font-size:",[0,30],";font-weight:600;margin-left:",[0,30],";width:",[0,230],"}\n.",[1],"theme-green .",[1],"ocr-reStartbtn wx-button{background:hsla(0,0%,100%,.13)!important;border:1px solid #1aad19;color:#1aad19}\n.",[1],"theme-blue .",[1],"ocr-reStartbtn wx-button{background:rgb(45,114,241,.1)!important;border:",[0,2]," solid #2d72f1;color:#2d72f1}\n.",[1],"ocr-startbtn wx-button::after{border:none}\n.",[1],"ocr-checkboxview{margin-left:",[0,2],";margin-top:",[0,10],"}\n.",[1],"verify-ocr-title{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,20],";height:",[0,280],";-webkit-justify-content:center;justify-content:center;left:0;position:absolute;text-align:center;top:0;width:100%;z-index:100}\n.",[1],"ocr-camera-left{left:0}\n.",[1],"ocr-camera-left,.",[1],"ocr-camera-right{height:100%;position:absolute;top:",[0,280],";width:",[0,40],"}\n.",[1],"ocr-camera-right{right:0}\n.",[1],"verify-ocr-frameArea{height:100%;position:absolute;top:0;width:100%}\n.",[1],"ocr-back-frameArea{height:",[0,462],";left:",[0,40],";margin:0 auto;position:absolute;top:",[0,300],";width:",[0,670],"}\n.",[1],"verify-ocr-pre{bottom:0;position:absolute;top:",[0,742],";width:",[0,670],"}\n.",[1],"zIndex-100{z-index:100}\n.",[1],"vof-bg{height:100%;left:0;top:0;z-index:1}\n.",[1],"vof-bg,.",[1],"vof-preview{position:absolute;width:100%}\n.",[1],"vof-preview{height:50%;left:50%;overflow:hidden;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);z-index:3}\n.",[1],"verify-ocr-tools{-webkit-align-items:center;align-items:center;bottom:",[0,85],";display:-webkit-flex;display:flex;height:",[0,112],";left:0;position:absolute;text-align:center;width:100%;z-index:600}\n.",[1],"vot-album{color:#2574ea;font-size:",[0,32],";margin-left:",[0,40],";padding:",[0,40],"}\n.",[1],"vot-middle{left:50%;margin-left:",[0,-56],";position:absolute;top:0;z-index:1000}\n.",[1],"vot-middle wx-cover-image,.",[1],"vot-middle wx-image{height:",[0,112],";margin-left:",[0,-40],";margin-top:",[0,-40],";padding:",[0,40],";width:",[0,112],"}\n.",[1],"vot-right{color:#2574ea;font-size:",[0,32],";padding:40rrpx;position:absolute;right:",[0,40],"}\n.",[1],"ocr-result-title{color:#999;font-size:",[0,28],";padding:",[0,8]," 0 .5em}\n.",[1],"ocr-result-tip{color:#000;font-size:",[0,32],";font-weight:600}\n.",[1],"ocr-result-sec{border-bottom:",[0,2]," solid #eee;height:100%;min-height:",[0,90],"}\n.",[1],"ocr-risk-tip{margin:0 auto ",[0,40],";width:81%}\n.",[1],"photo-risk-tip{color:#fff!important;margin:0 ",[0,40]," ",[0,40],"}\n.",[1],"ocr-input-title{color:#979797;font-size:",[0,32],";width:",[0,160],"}\n.",[1],"svg_icon-inner{background-repeat:no-repeat;background-size:contain;height:",[0,60],";width:",[0,72],"}\n.",[1],"theme-green .",[1],"svg_icon-inner{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2732\x27 height\x3d\x2732\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Ccircle cx\x3d\x2716\x27 cy\x3d\x2717\x27 r\x3d\x273\x27 stroke\x3d\x27%231aad19\x27 stroke-width\x3d\x272\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M12 8v3H6v13h20V11h-6V8h-8Zm-2-.4V9H5.6A1.6 1.6 0 0 0 4 10.6v13.8A1.6 1.6 0 0 0 5.6 26h20.8a1.6 1.6 0 0 0 1.6-1.6V10.6A1.6 1.6 0 0 0 26.4 9H22V7.6A1.6 1.6 0 0 0 20.4 6h-8.8A1.6 1.6 0 0 0 10 7.6Z\x27 fill\x3d\x27%231aad19\x27/%3E%3C/svg%3E\x22)}\n.",[1],"theme-blue .",[1],"svg_icon-inner{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2732\x27 height\x3d\x2732\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Ccircle cx\x3d\x2716\x27 cy\x3d\x2717\x27 r\x3d\x273\x27 stroke\x3d\x27%232d72f1\x27 stroke-width\x3d\x272\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M12 8v3H6v13h20V11h-6V8h-8Zm-2-.4V9H5.6A1.6 1.6 0 0 0 4 10.6v13.8A1.6 1.6 0 0 0 5.6 26h20.8a1.6 1.6 0 0 0 1.6-1.6V10.6A1.6 1.6 0 0 0 26.4 9H22V7.6A1.6 1.6 0 0 0 20.4 6h-8.8A1.6 1.6 0 0 0 10 7.6Z\x27 fill\x3d\x27%232d72f1\x27/%3E%3C/svg%3E\x22)}\n.",[1],"ocr-top-phone{-webkit-align-items:center;align-items:center;border-bottom:",[0,2]," solid #e4e4e4;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,130],";margin:0 auto}\n.",[1],"ocr-ts-input{-webkit-flex:1;flex:1}\n.",[1],"ocr-ts-input wx-input{font-size:",[0,32],";height:",[0,32],";line-height:",[0,32],"}\n.",[1],"ocr-ts-btn{color:#888;font-size:",[0,28],";min-width:",[0,80],";padding:",[0,20]," 0;text-align:right}\n.",[1],"ocr-btn{margin:0 auto}\n.",[1],"ocr-btn wx-button{border:none!important;color:#fff!important;font-size:",[0,36],";height:",[0,102],";line-height:",[0,102],";width:70%}\n.",[1],"ocr-footer{height:",[0,220],"}\n.",[1],"ocr-footer-content{background:linear-gradient(179.01deg,hsla(0,0%,100%,.8) -.05%,#fff 88.43%);bottom:0;height:",[0,220],";position:fixed;width:80%;z-index:999}\n.",[1],"ocr_hmt_container{color:#999;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,48],";transition:all .2s linear;width:100%}\n.",[1],"theme-blue .",[1],"ocr_hmt_container .",[1],"ocr_hmt_item.",[1],"active{color:#2d72f1}\n.",[1],"theme-green .",[1],"ocr_hmt_container .",[1],"ocr_hmt_item.",[1],"active{color:#1aad19}\n.",[1],"theme-blue .",[1],"ocr_hmt_container .",[1],"ocr_hmt_item.",[1],"active .",[1],"ocr_hmt_item_text:before{background:#2d72f1}\n.",[1],"theme-green .",[1],"ocr_hmt_container .",[1],"ocr_hmt_item.",[1],"active .",[1],"ocr_hmt_item_text:before{background:#1aad19}\n.",[1],"ocr_hmt_item{-webkit-flex:1;flex:1;text-align:center}\n.",[1],"ocr_hmt_item_text{position:relative}\n.",[1],"ocr_hmt_item .",[1],"ocr_hmt_item_text:before{background:#fff;bottom:",[0,-20],";content:\x22\x22;height:",[0,4],";left:10%;position:absolute;transition:all .2s linear;width:0}\n.",[1],"ocr_hmt_item.",[1],"active .",[1],"ocr_hmt_item_text:before{transition:all .2s linear;width:80%}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:0 .6em .6em}\n.",[1],"weui-dialog__tip{color:#888;font-size:14px;margin:0;text-align:center}\n.",[1],"weui-dialog__imgTip{display:-webkit-flex;display:flex;-webkit-flex:column;flex:column}\n.",[1],"weui-dialog__imgTop{height:",[0,80],";margin:",[0,10]," ",[0,20],";width:",[0,100],"}\n.",[1],"weui-dialog__imgFail{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2732\x27 height\x3d\x2732\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Ccircle cx\x3d\x2716\x27 cy\x3d\x2716\x27 r\x3d\x2716\x27 fill\x3d\x27%23F76260\x27/%3E%3Cpath d\x3d\x27M25.519 8.663 23.257 6.4l-7.258 7.258L8.741 6.4 6.48 8.663l7.258 7.257-7.258 7.256 2.262 2.263L16 18.183l7.258 7.256 2.262-2.263-7.258-7.256 7.258-7.257Z\x27 fill\x3d\x27%23fff\x27/%3E%3C/svg%3E\x22);height:",[0,20],";margin:",[0,10]," ",[0,20],";width:",[0,20],"}\n.",[1],"verify-absolute-bg{bottom:0;position:absolute;top:0;width:100%}\n.",[1],"large .",[1],"verify-ocr-pre{top:",[0,912],"}\n.",[1],"large .",[1],"ocr-back-frameArea{top:",[0,450],"}\n.",[1],"large .",[1],"verify-ocr-title{height:",[0,450],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/Ocr/ocr.wxss:1:5605)",{path:"./verify_mpsdk/components/flow/Ocr/ocr.wxss"});
}$gwx0_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_13 || [];
function gz$gwx0_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nfc-container'])
Z([3,'tips-img-container'])
Z([a,[3,'animation-part '],[[7],[3,'status']]])
Z([3,'idcard'])
Z([3,'widthFix'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/nfc/animation/idcard.png'])
Z([3,'phone'])
Z(z[4])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/nfc/animation/phone.png'])
Z([3,'nfc-part success'])
Z([3,'nfc-wifi wifi'])
Z([3,'nfc-part error'])
Z(z[10])
Z([3,'icon icon-success'])
Z([3,'icon icon-error'])
Z([3,'circle circle1'])
Z(z[4])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/nfc/circle-1.png'])
Z([3,'circle circle2'])
Z(z[4])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/nfc/circle-2.png'])
Z([3,'tips-container'])
Z([3,'none'])
Z([3,'false'])
Z([3,'tips1'])
Z([a,[[6],[[6],[[7],[3,'nfcTips']],[[7],[3,'status']]],[3,'tips1']]])
Z([3,'tips2'])
Z([a,[[6],[[6],[[7],[3,'nfcTips']],[[7],[3,'status']]],[3,'tips2']]])
Z([[2,'==='],[[7],[3,'status']],[1,'waiting']])
Z([3,'eIDreadCardNfcStart'])
Z([3,'verify-btn'])
Z([3,'primary'])
Z([3,'开始验证'])
Z([[6],[[7],[3,'dialogConfig']],[3,'visible']])
Z([3,'handleCancelDialog'])
Z([3,'handleCloseDialog'])
Z([3,'handleConfirmDialog'])
Z([[6],[[7],[3,'dialogConfig']],[3,'cancelColor']])
Z([[6],[[7],[3,'dialogConfig']],[3,'cancelText']])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmColor']])
Z([[6],[[7],[3,'dialogConfig']],[3,'confirmText']])
Z([[6],[[7],[3,'dialogConfig']],[3,'showCancel']])
Z([[6],[[7],[3,'dialogConfig']],[3,'showConfirm']])
Z([[6],[[7],[3,'dialogConfig']],[3,'title']])
Z([3,'height:140rpx;text-align: center;padding: 0 60rpx;color:rgba(0, 0, 0, 0.6);'])
Z([[6],[[7],[3,'dialogConfig']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_13=true;
var x=['./verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_13_1()
var f3L=_n('view')
_rz(z,f3L,'class',0,e,s,gg)
var h5L=_n('view')
_rz(z,h5L,'class',1,e,s,gg)
var o6L=_n('view')
_rz(z,o6L,'class',2,e,s,gg)
var c7L=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(o6L,c7L)
var o8L=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(o6L,o8L)
var l9L=_n('view')
_rz(z,l9L,'class',9,e,s,gg)
var a0L=_n('view')
_rz(z,a0L,'class',10,e,s,gg)
_(l9L,a0L)
_(o6L,l9L)
var tAM=_n('view')
_rz(z,tAM,'class',11,e,s,gg)
var eBM=_n('view')
_rz(z,eBM,'class',12,e,s,gg)
_(tAM,eBM)
_(o6L,tAM)
var bCM=_n('view')
_rz(z,bCM,'class',13,e,s,gg)
_(o6L,bCM)
var oDM=_n('view')
_rz(z,oDM,'class',14,e,s,gg)
_(o6L,oDM)
var xEM=_mz(z,'image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(o6L,xEM)
var oFM=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(o6L,oFM)
_(h5L,o6L)
_(f3L,h5L)
var fGM=_mz(z,'view',['class',21,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var hIM=_n('view')
_rz(z,hIM,'class',24,e,s,gg)
var oJM=_oz(z,25,e,s,gg)
_(hIM,oJM)
_(fGM,hIM)
var cKM=_n('view')
_rz(z,cKM,'class',26,e,s,gg)
var oLM=_oz(z,27,e,s,gg)
_(cKM,oLM)
_(fGM,cKM)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,28,e,s,gg)){cHM.wxVkey=1
var lMM=_mz(z,'button',['bindtap',29,'class',1,'type',2],[],e,s,gg)
var aNM=_oz(z,32,e,s,gg)
_(lMM,aNM)
_(cHM,lMM)
}
cHM.wxXCkey=1
_(f3L,fGM)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,33,e,s,gg)){c4L.wxVkey=1
var tOM=_mz(z,'dialog',['bindcancel',34,'bindclose',1,'bindconfirm',2,'cancelColor',3,'cancelText',4,'confirmColor',5,'confirmText',6,'showCancel',7,'showConfirm',8,'title',9],[],e,s,gg)
var ePM=_n('view')
_rz(z,ePM,'style',44,e,s,gg)
var bQM=_n('rich-text')
_rz(z,bQM,'nodes',45,e,s,gg)
_(ePM,bQM)
_(tOM,ePM)
_(c4L,tOM)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
_(r,f3L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxml'] = [$gwx0_XC_13, './verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxml'] = $gwx0_XC_13( './verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxss'] = setCssToHead([".",[1],"nfc-container{text-align:center;width:100%}\n.",[1],"tips-img-container{overflow:hidden;position:relative}\n@-webkit-keyframes despire{from{opacity:1}\nto{opacity:0}\n}@keyframes despire{from{opacity:1}\nto{opacity:0}\n}@-webkit-keyframes spinLeft{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spinLeft{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@-webkit-keyframes idcard-start{0%{left:",[0,0],";width:",[0,750],"}\n100%{left:",[0,55],";width:",[0,640],"}\n}@keyframes idcard-start{0%{left:",[0,0],";width:",[0,750],"}\n100%{left:",[0,55],";width:",[0,640],"}\n}@-webkit-keyframes idcard-end{0%{left:",[0,55],";width:",[0,640],"}\n100%{left:",[0,0],";width:",[0,750],"}\n}@keyframes idcard-end{0%{left:",[0,55],";width:",[0,640],"}\n100%{left:",[0,0],";width:",[0,750],"}\n}@-webkit-keyframes opacityDespire{0%{opacity:0}\n100%{opacity:1}\n}@keyframes opacityDespire{0%{opacity:0}\n100%{opacity:1}\n}@-webkit-keyframes opacityCome{0%{opacity:0}\n100%{opacity:1}\n}@keyframes opacityCome{0%{opacity:0}\n100%{opacity:1}\n}@-webkit-keyframes phone-ready{0%{-webkit-animation-timing-function:ease;animation-timing-function:ease;top:",[0,600],"}\n15%{-webkit-animation-timing-function:ease;animation-timing-function:ease;top:",[0,30],"}\n31%{top:",[0,30],"}\n100%{top:",[0,30],"}\n}@keyframes phone-ready{0%{-webkit-animation-timing-function:ease;animation-timing-function:ease;top:",[0,600],"}\n15%{-webkit-animation-timing-function:ease;animation-timing-function:ease;top:",[0,30],"}\n31%{top:",[0,30],"}\n100%{top:",[0,30],"}\n}@-webkit-keyframes loading{0%{background:rgba(13,193,96,0)}\n15%{background:rgba(13,193,96,.05)}\n31%{background:rgba(13,193,96,.2)}\n37%{background:rgba(13,193,96,.05)}\n58%{background:rgba(13,193,96,.2)}\n68%{background:rgba(13,193,96,.05)}\n90%{background:rgba(13,193,96,.2)}\n100%{background:rgba(13,193,96,0)}\n}@keyframes loading{0%{background:rgba(13,193,96,0)}\n15%{background:rgba(13,193,96,.05)}\n31%{background:rgba(13,193,96,.2)}\n37%{background:rgba(13,193,96,.05)}\n58%{background:rgba(13,193,96,.2)}\n68%{background:rgba(13,193,96,.05)}\n90%{background:rgba(13,193,96,.2)}\n100%{background:rgba(13,193,96,0)}\n}@-webkit-keyframes loading-ready{0%{background:rgba(13,193,96,0);border-color:rgba(13,193,96,0);opacity:0}\n15%{background:rgba(13,193,96,0);border-color:rgba(13,193,96,0);opacity:0}\n26%{background:rgba(13,193,96,.05);border-color:rgba(13,193,96,.5);opacity:.5}\n31%{background:rgba(13,193,96,.2);border-color:#0dc160;opacity:1}\n49%{background:rgba(13,193,96,.05)}\n58%{background:rgba(13,193,96,.2)}\n79%{background:rgba(13,193,96,.05)}\n85%{background:rgba(13,193,96,.2)}\n100%{background:rgba(13,193,96,0)}\n}@keyframes loading-ready{0%{background:rgba(13,193,96,0);border-color:rgba(13,193,96,0);opacity:0}\n15%{background:rgba(13,193,96,0);border-color:rgba(13,193,96,0);opacity:0}\n26%{background:rgba(13,193,96,.05);border-color:rgba(13,193,96,.5);opacity:.5}\n31%{background:rgba(13,193,96,.2);border-color:#0dc160;opacity:1}\n49%{background:rgba(13,193,96,.05)}\n58%{background:rgba(13,193,96,.2)}\n79%{background:rgba(13,193,96,.05)}\n85%{background:rgba(13,193,96,.2)}\n100%{background:rgba(13,193,96,0)}\n}.",[1],"animation-part.",[1],"ready .",[1],"circle,.",[1],"animation-part.",[1],"ready .",[1],"icon,.",[1],"animation-part.",[1],"ready .",[1],"nfc-part.",[1],"error,.",[1],"animation-part.",[1],"waiting .",[1],"circle,.",[1],"animation-part.",[1],"waiting .",[1],"icon,.",[1],"animation-part.",[1],"waiting .",[1],"nfc-part,.",[1],"animation-part.",[1],"waiting .",[1],"phone{opacity:0!important}\n.",[1],"animation-part.",[1],"ready .",[1],"nfc-part.",[1],"success{-webkit-animation:loading-ready 3.1s ease infinite;animation:loading-ready 3.1s ease infinite}\n.",[1],"animation-part.",[1],"ready .",[1],"phone{-webkit-animation:phone-ready 3.1s ease infinite;animation:phone-ready 3.1s ease infinite;top:",[0,30],"}\n.",[1],"animation-part.",[1],"ready .",[1],"idcard{-webkit-animation:idcard-start .4s 1;animation:idcard-start .4s 1;left:",[0,55],";width:",[0,640],"}\n.",[1],"animation-part.",[1],"verifying .",[1],"idcard{left:",[0,55],";width:",[0,640],"}\n.",[1],"animation-part.",[1],"verifying .",[1],"circle1{-webkit-animation:opacityCome .5s 1,spinLeft 2s linear infinite;animation:opacityCome .5s 1,spinLeft 2s linear infinite}\n.",[1],"animation-part.",[1],"verifying .",[1],"circle2{-webkit-animation:opacityCome .5s 1,spinLeft 1s linear infinite;animation:opacityCome .5s 1,spinLeft 1s linear infinite}\n.",[1],"animation-part.",[1],"verifying .",[1],"icon,.",[1],"animation-part.",[1],"verifying .",[1],"nfc-part.",[1],"error{opacity:0!important}\n.",[1],"animation-part.",[1],"verifying .",[1],"nfc-part.",[1],"success{-webkit-animation:loading 3.1s ease infinite;animation:loading 3.1s ease infinite}\n.",[1],"animation-part.",[1],"success .",[1],"circle,.",[1],"animation-part.",[1],"success .",[1],"nfc-part,.",[1],"animation-part.",[1],"success .",[1],"phone{-webkit-animation:despire 1 .5;animation:despire 1 .5}\n.",[1],"animation-part.",[1],"success .",[1],"circle,.",[1],"animation-part.",[1],"success .",[1],"icon-error,.",[1],"animation-part.",[1],"success .",[1],"nfc-part,.",[1],"animation-part.",[1],"success .",[1],"nfc-part.",[1],"error,.",[1],"animation-part.",[1],"success .",[1],"phone{opacity:0!important}\n.",[1],"animation-part.",[1],"success .",[1],"idcard{-webkit-animation:idcard-end .3s 1;animation:idcard-end .3s 1;left:",[0,0],";top:",[0,0],";width:",[0,750],"}\n.",[1],"animation-part.",[1],"success .",[1],"phone{-webkit-animation:phone-end .3s 1;animation:phone-end .3s 1}\n.",[1],"animation-part.",[1],"success .",[1],"icon.",[1],"icon-success{-webkit-animation:opacityCome .3s 1;animation:opacityCome .3s 1}\n.",[1],"animation-part.",[1],"error .",[1],"idcard{left:",[0,55],";width:",[0,640],"}\n.",[1],"animation-part.",[1],"error .",[1],"icon.",[1],"icon-error{-webkit-animation:opacityCome .3s 1;animation:opacityCome .3s 1}\n.",[1],"animation-part.",[1],"error .",[1],"circle,.",[1],"animation-part.",[1],"error .",[1],"icon-success,.",[1],"animation-part.",[1],"error .",[1],"nfc-part.",[1],"success{opacity:0!important}\n.",[1],"nfc-container .",[1],"tips-container{margin-top:",[0,40],"}\n.",[1],"nfc-container .",[1],"tips1{font-size:",[0,64],";font-style:normal;font-weight:600;margin:",[0,40]," 0}\n.",[1],"nfc-container .",[1],"tips1,.",[1],"nfc-container .",[1],"tips2{color:#000;letter-spacing:",[0,-.6],";line-height:",[0,64],";text-align:center}\n.",[1],"nfc-container .",[1],"tips2{font-family:PingFang SC;font-size:",[0,40],"}\n.",[1],"nfc-container .",[1],"verify-btn{margin-bottom:",[0,100],";margin-top:",[0,100],";width:70%}\n.",[1],"animation-part{height:",[0,630],";position:relative}\n.",[1],"animation-part .",[1],"idcard{top:",[0,-50],"}\n.",[1],"animation-part .",[1],"idcard,.",[1],"animation-part .",[1],"phone{left:0;position:absolute;width:",[0,750],";z-index:2}\n.",[1],"animation-part .",[1],"phone{height:",[0,600],";top:",[0,30],"}\n.",[1],"nfc-part.",[1],"success{border:",[0,4]," dashed #1aad19}\n.",[1],"nfc-part.",[1],"error,.",[1],"nfc-part.",[1],"success{box-sizing:border-box;height:",[0,180],";left:",[0,275],";position:absolute;top:",[0,90],";width:",[0,214],";z-index:3}\n.",[1],"nfc-part.",[1],"error{background:rgba(255,109,47,.1);border:",[0,4]," dashed #ff6d2f}\n.",[1],"nfc-part.",[1],"success .",[1],"wifi{background:50%;background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2734\x27 height\x3d\x2747\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27M14.808 5.232s.933-.42 1.524.25c.59.686 2.1 3.306 2.1 5.925 0 2.62-.654 5.411-1.354 6.331-.668.936-1.337.936-1.85.593-.498-.327-8.336-6.331-8.756-6.502-.436-.172-.591.249-.171 2.51.42 2.34-.265 2.978-.856 3.072-.575.047-2.348-.421-2.442-5.162-.077-4.724 1.182-5.488 1.773-5.488 1.105 0 9.534 7.578 10.11 7.516.513-.078.761-3.29-.218-5.832-1.12-2.745.14-3.213.14-3.213ZM28.354.507c2.83 5.63 2.643 10.963 2.643 11.493 0 .53.187 5.863-2.643 11.492 0 0-.731.858-1.836.344-1.088-.515-.715-1.856-.715-1.856s2.302-4.444 2.24-9.902V12c.062-5.458-2.24-9.98-2.24-9.98S25.43.68 26.518.164c1.105-.514 1.836.343 1.836.343Zm-5.49 2.527C25.18 7.26 25.025 11.47 24.994 12c.031.53.187 4.553-2.13 9.122 0 0-.731.858-1.835.343-1.09-.514-.716-1.855-.716-1.855s1.493-2.152 1.726-7.532V12c-.155-5.411-1.726-7.438-1.726-7.438s-.373-1.357.716-1.856c1.104-.514 1.835.328 1.835.328Z\x27 fill\x3d\x27url(%23a)\x27/%3E%3Cpath d\x3d\x27M10.744 31.364V43H8.62l-5.062-7.324h-.085V43h-2.46V31.364H3.17l5.023 7.318h.102v-7.318h2.45ZM12.777 43V31.364h7.705v2.028h-5.245v2.773h4.733v2.028h-4.733V43h-2.46Zm19.626-7.563h-2.488a2.436 2.436 0 0 0-.279-.857c-.14-.254-.32-.47-.54-.648a2.376 2.376 0 0 0-.76-.41 2.912 2.912 0 0 0-.927-.141c-.602 0-1.127.15-1.574.449-.447.295-.793.727-1.04 1.295-.246.564-.369 1.25-.369 2.057 0 .83.123 1.526.37 2.09.25.565.598.991 1.045 1.28.447.287.964.431 1.551.431.33 0 .634-.044.915-.13.284-.088.536-.215.756-.381.22-.17.401-.377.545-.62.148-.242.25-.519.307-.83l2.488.012a4.642 4.642 0 0 1-1.511 2.87 4.84 4.84 0 0 1-1.534.92c-.591.223-1.26.335-2.006.335-1.038 0-1.966-.235-2.784-.704-.814-.47-1.458-1.15-1.932-2.04-.47-.89-.704-1.968-.704-3.233 0-1.27.239-2.349.716-3.239.477-.89 1.125-1.568 1.943-2.034.818-.47 1.738-.704 2.761-.704.674 0 1.3.094 1.875.284.58.189 1.093.465 1.54.83.447.359.81.8 1.091 1.323.284.523.466 1.121.545 1.795Z\x27 fill\x3d\x27%2333E078\x27/%3E%3Cdefs%3E%3ClinearGradient id\x3d\x27a\x27 x1\x3d\x2717\x27 y1\x3d\x270\x27 x2\x3d\x2717\x27 y2\x3d\x2724\x27 gradientUnits\x3d\x27userSpaceOnUse\x27%3E%3Cstop stop-color\x3d\x27%2332E078\x27/%3E%3Cstop offset\x3d\x271\x27 stop-color\x3d\x27%2330E078\x27 stop-opacity\x3d\x27.58\x27/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E\x22);background-repeat:no-repeat;height:",[0,180],";opacity:1}\n.",[1],"nfc-part.",[1],"error .",[1],"wifi{background:50%;background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2734\x27 height\x3d\x2747\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27M14.808 5.232s.933-.42 1.524.25c.59.686 2.1 3.306 2.1 5.925 0 2.62-.654 5.411-1.354 6.331-.668.936-1.337.936-1.85.593-.498-.327-8.336-6.331-8.756-6.502-.436-.172-.591.249-.171 2.51.42 2.34-.265 2.978-.856 3.072-.575.047-2.348-.421-2.442-5.162-.077-4.724 1.182-5.488 1.773-5.488 1.105 0 9.534 7.578 10.11 7.516.513-.078.761-3.29-.218-5.832-1.12-2.745.14-3.213.14-3.213ZM28.354.507c2.83 5.63 2.643 10.963 2.643 11.493 0 .53.187 5.863-2.643 11.492 0 0-.731.858-1.836.344-1.088-.515-.715-1.856-.715-1.856s2.302-4.444 2.24-9.902V12c.062-5.458-2.24-9.98-2.24-9.98S25.43.68 26.518.164c1.105-.514 1.836.343 1.836.343Zm-5.49 2.527C25.18 7.26 25.025 11.47 24.994 12c.031.53.187 4.553-2.13 9.122 0 0-.731.858-1.835.343-1.09-.514-.716-1.855-.716-1.855s1.493-2.152 1.726-7.532V12c-.155-5.411-1.726-7.438-1.726-7.438s-.373-1.357.716-1.856c1.104-.514 1.835.328 1.835.328ZM10.744 31.364V43H8.62l-5.062-7.324h-.085V43h-2.46V31.364H3.17l5.023 7.318h.102v-7.318h2.45ZM12.777 43V31.364h7.705v2.028h-5.245v2.773h4.733v2.028h-4.733V43h-2.46Zm19.626-7.563h-2.488a2.436 2.436 0 0 0-.279-.857c-.14-.254-.32-.47-.54-.648a2.376 2.376 0 0 0-.76-.41 2.912 2.912 0 0 0-.927-.141c-.602 0-1.127.15-1.574.449-.447.295-.793.727-1.04 1.295-.246.564-.369 1.25-.369 2.057 0 .83.123 1.526.37 2.09.25.565.598.991 1.045 1.28.447.287.964.431 1.551.431.33 0 .634-.044.915-.13.284-.088.536-.215.756-.381.22-.17.401-.377.545-.62.148-.242.25-.519.307-.83l2.488.012a4.642 4.642 0 0 1-1.511 2.87 4.84 4.84 0 0 1-1.534.92c-.591.223-1.26.335-2.006.335-1.038 0-1.966-.235-2.784-.704-.814-.47-1.458-1.15-1.932-2.04-.47-.89-.704-1.968-.704-3.233 0-1.27.239-2.349.716-3.239.477-.89 1.125-1.568 1.943-2.034.818-.47 1.738-.704 2.761-.704.674 0 1.3.094 1.875.284.58.189 1.093.465 1.54.83.447.359.81.8 1.091 1.323.284.523.466 1.121.545 1.795Z\x27 fill\x3d\x27%23FF6D2F\x27/%3E%3C/svg%3E\x22);background-repeat:no-repeat;height:",[0,180],"}\n.",[1],"tips-img-container .",[1],"circle1{height:",[0,360],";left:",[0,0],";opacity:.6;width:",[0,360],"}\n.",[1],"tips-img-container .",[1],"circle1,.",[1],"tips-img-container .",[1],"circle2{background-size:cover;bottom:0;margin:auto;position:absolute;right:0;top:",[0,0],";z-index:1}\n.",[1],"tips-img-container .",[1],"circle2{height:",[0,450],";left:0;opacity:.8;width:",[0,450],"}\n.",[1],"icon{background-position:top;background-repeat:no-repeat;background-size:cover;height:",[0,170],";width:",[0,170],";z-index:4}\n.",[1],"icon-success{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2783\x27 height\x3d\x2784\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M66 37.5C66 52.688 53.688 65 38.5 65S11 52.688 11 37.5 23.312 10 38.5 10 66 22.312 66 37.5Zm10 0C76 58.21 59.21 75 38.5 75a37.38 37.38 0 0 1-14.721-3H11v-9.005C4.794 56.305 1 47.345 1 37.5 1 16.79 17.79 0 38.5 0S76 16.79 76 37.5Z\x27 fill\x3d\x27url(%23a)\x27/%3E%3Cpath d\x3d\x27m23.142 36.755 7.582 8.155a2.258 2.258 0 0 0 3.143.16l17.64-15.486\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x2710\x27/%3E%3Cg opacity\x3d\x27.1\x27 filter\x3d\x27url(%23b)\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M69 42.5C69 57.688 56.688 70 41.5 70S14 57.688 14 42.5 26.312 15 41.5 15 69 27.312 69 42.5Zm10 0C79 63.21 62.21 80 41.5 80a37.38 37.38 0 0 1-14.721-3H14v-9.005C7.794 61.305 4 52.345 4 42.5 4 21.79 20.79 5 41.5 5S79 21.79 79 42.5Z\x27 fill\x3d\x27%230DC160\x27/%3E%3Cpath d\x3d\x27m26.142 41.755 7.582 8.155a2.258 2.258 0 0 0 3.143.16l17.64-15.486\x27 stroke\x3d\x27%230DC160\x27 stroke-width\x3d\x2710\x27/%3E%3C/g%3E%3Cdefs%3E%3ClinearGradient id\x3d\x27a\x27 x1\x3d\x2738.5\x27 y1\x3d\x270\x27 x2\x3d\x2713\x27 y2\x3d\x2784.5\x27 gradientUnits\x3d\x27userSpaceOnUse\x27%3E%3Cstop stop-color\x3d\x27%230DC160\x27/%3E%3Cstop offset\x3d\x271\x27 stop-color\x3d\x27%230DC160\x27 stop-opacity\x3d\x270\x27/%3E%3C/linearGradient%3E%3Cfilter id\x3d\x27b\x27 x\x3d\x270\x27 y\x3d\x271\x27 width\x3d\x2783\x27 height\x3d\x2783\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27shape\x27/%3E%3CfeGaussianBlur stdDeviation\x3d\x272\x27 result\x3d\x27effect1_foregroundBlur_1228_12596\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22);position:absolute;right:",[0,110],";top:",[0,100],"}\n.",[1],"icon-error{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2784\x27 height\x3d\x2787\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27m48.477 27.477-22 22M48.345 49.345l-22-22\x27 stroke\x3d\x27%23FF6D2F\x27 stroke-width\x3d\x2710\x27/%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M10 62.995C3.794 56.305 0 47.345 0 37.5 0 16.79 16.79 0 37.5 0S75 16.79 75 37.5 58.21 75 37.5 75a37.38 37.38 0 0 1-14.721-3H10v-9.005ZM65 37.5C65 52.688 52.688 65 37.5 65a27.336 27.336 0 0 1-16.127-5.222 27.691 27.691 0 0 1-2.571-2.113C13.374 52.63 10 45.466 10 37.5 10 22.312 22.312 10 37.5 10S65 22.312 65 37.5Z\x27 fill\x3d\x27url(%23a)\x27/%3E%3Cg opacity\x3d\x27.1\x27 filter\x3d\x27url(%23b)\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M15 70.995C8.794 64.305 5 55.345 5 45.5 5 24.79 21.79 8 42.5 8S80 24.79 80 45.5 63.21 83 42.5 83a37.38 37.38 0 0 1-14.721-3H15v-9.005ZM70 45.5C70 60.688 57.688 73 42.5 73a27.336 27.336 0 0 1-16.127-5.222 27.691 27.691 0 0 1-2.571-2.113C18.375 60.63 15 53.466 15 45.5 15 30.312 27.312 18 42.5 18S70 30.312 70 45.5Z\x27 fill\x3d\x27%23FF6D2F\x27/%3E%3C/g%3E%3Cdefs%3E%3ClinearGradient id\x3d\x27a\x27 x1\x3d\x2737.5\x27 y1\x3d\x270\x27 x2\x3d\x2715.5\x27 y2\x3d\x2788.5\x27 gradientUnits\x3d\x27userSpaceOnUse\x27%3E%3Cstop stop-color\x3d\x27%23FF6D2F\x27/%3E%3Cstop offset\x3d\x271\x27 stop-color\x3d\x27%23FF6D2F\x27 stop-opacity\x3d\x270\x27/%3E%3C/linearGradient%3E%3Cfilter id\x3d\x27b\x27 x\x3d\x271\x27 y\x3d\x274\x27 width\x3d\x2783\x27 height\x3d\x2783\x27 filterUnits\x3d\x27userSpaceOnUse\x27 color-interpolation-filters\x3d\x27sRGB\x27%3E%3CfeFlood flood-opacity\x3d\x270\x27 result\x3d\x27BackgroundImageFix\x27/%3E%3CfeBlend in\x3d\x27SourceGraphic\x27 in2\x3d\x27BackgroundImageFix\x27 result\x3d\x27shape\x27/%3E%3CfeGaussianBlur stdDeviation\x3d\x272\x27 result\x3d\x27effect1_foregroundBlur_1228_12585\x27/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E\x22);position:absolute;right:",[0,20],";top:",[0,50],";z-index:4}\n",],undefined,{path:"./verify_mpsdk/components/flow/Ocr/verifyNfc/verifyNfc.wxss"});
}$gwx0_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_14 || [];
function gz$gwx0_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[7],[3,'isShowGuide']])
Z([[9],[[10],[[7],[3,'cmsConfig']]],[[8],'theme',[[7],[3,'theme']]]])
Z([3,'rtLiveGuide'])
Z([3,'container'])
Z([a,[3,'video-container '],[[7],[3,'theme']]])
Z([3,'video-mask'])
Z([3,'videoMask'])
Z([3,'border'])
Z([3,'./videoBottom.png'])
Z([3,'prepare'])
Z([3,'https://faceid-h5-1254418846.cos.ap-guangzhou.myqcloud.com/images/LiveReflect1V1/grayPerson.png'])
Z([[7],[3,'comparing']])
Z([3,'l'])
Z([3,'margin-top:-26rpx;z-index: 6'])
Z(z[5][2])
Z([[7],[3,'isCameraOk']])
Z([3,'handleCameraError'])
Z([3,'handleCameraInit'])
Z([3,'front'])
Z([3,'off'])
Z([3,'medium'])
Z([3,'width: 580rpx; height:580rpx;over-flow:hidden'])
Z([3,'capture'])
Z([3,'width: 0px; height: 0px;'])
Z([3,'2d'])
Z([3,'top-tips'])
Z([a,[3,'z-index:'],[[2,'?:'],[[7],[3,'isChangeColor']],[1,1],[1,6]],[3,', color: '],[[7],[3,'toastColor']]])
Z([a,[[7],[3,'toastMessage']]])
Z([3,'guide-overlay'])
Z([3,'guide-overlay-shape'])
Z([a,[3,'box-shadow: 0 0 0 99999rpx '],[[7],[3,'currentColorRgba']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_14=true;
var x=['./verify_mpsdk/components/flow/RTLive/RTLive.wxml','./template/Guid.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_14_1()
var xSM=e_[x[0]].i
_ai(xSM,x[1],e_,x[0],1,1)
var oTM=_v()
_(r,oTM)
if(_oz(z,0,e,s,gg)){oTM.wxVkey=1
var fUM=_v()
_(oTM,fUM)
if(_oz(z,1,e,s,gg)){fUM.wxVkey=1
var cVM=_v()
_(fUM,cVM)
var hWM=_oz(z,3,e,s,gg)
var oXM=_gd(x[0],hWM,e_,d_)
if(oXM){
var cYM=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
cVM.wxXCkey=3
oXM(cYM,cYM,cVM,gg)
gg.f=cur_globalf
}
else _w(hWM,x[0],1,116)
}
else{fUM.wxVkey=2
var oZM=_n('view')
_rz(z,oZM,'class',4,e,s,gg)
var l1M=_n('view')
_rz(z,l1M,'class',5,e,s,gg)
var e4M=_mz(z,'view',['class',6,'ref',1],[],e,s,gg)
var b5M=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(e4M,b5M)
var o6M=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(e4M,o6M)
_(l1M,e4M)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,12,e,s,gg)){a2M.wxVkey=1
var x7M=_mz(z,'loading',['size',13,'style',1,'theme',2],[],e,s,gg)
_(a2M,x7M)
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,16,e,s,gg)){t3M.wxVkey=1
var o8M=_mz(z,'camera',['binderror',17,'bindinitdone',1,'devicePosition',2,'flash',3,'frameSize',4,'style',5],[],e,s,gg)
_(t3M,o8M)
}
a2M.wxXCkey=1
a2M.wxXCkey=3
t3M.wxXCkey=1
_(oZM,l1M)
var f9M=_mz(z,'canvas',['id',23,'style',1,'type',2],[],e,s,gg)
_(oZM,f9M)
var c0M=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var hAN=_oz(z,28,e,s,gg)
_(c0M,hAN)
_(oZM,c0M)
var oBN=_n('view')
_rz(z,oBN,'class',29,e,s,gg)
var cCN=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
_(oBN,cCN)
_(oZM,oBN)
_(fUM,oZM)
}
fUM.wxXCkey=1
fUM.wxXCkey=3
}
oTM.wxXCkey=1
oTM.wxXCkey=3
xSM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/RTLive/RTLive.wxml'] = [$gwx0_XC_14, './verify_mpsdk/components/flow/RTLive/RTLive.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/RTLive/RTLive.wxml'] = $gwx0_XC_14( './verify_mpsdk/components/flow/RTLive/RTLive.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/RTLive/RTLive.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"container{-webkit-align-items:center;align-items:center;box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"container,.",[1],"video-container{display:-webkit-flex;display:flex}\n.",[1],"video-container{height:",[0,580],";-webkit-justify-content:center;justify-content:center;margin:",[0,40]," 0 0;position:relative;width:",[0,580],"}\n.",[1],"top-tips{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin:",[0,60]," 0;padding:",[0,10]," 0;text-align:center;z-index:6}\n.",[1],"cover-push-status-image{height:",[0,584],";left:0;position:absolute;top:",[0,-2],";width:",[0,584],";z-index:4}\n.",[1],"video-container .",[1],"video-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,644],";-webkit-justify-content:center;justify-content:center;position:absolute;top:",[0,-30],";width:",[0,644],"}\n.",[1],"video-container .",[1],"video-mask .",[1],"border{position:absolute;width:100%}\n.",[1],"video-container .",[1],"video-mask .",[1],"prepare{border-radius:50%;height:",[0,580],";overflow:hidden;position:absolute;width:",[0,580],"}\n.",[1],"video-container .",[1],"video-back{border-radius:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;z-index:2}\n.",[1],"video-container .",[1],"video-loading{bottom:0;margin:auto;position:absolute;top:0;z-index:4}\n.",[1],"question-container{word-wrap:break-word;border-radius:",[0,32],";display:-webkit-flex;display:flex;display:block;margin:",[0,84]," 0;padding:",[0,10]," ",[0,4],";width:90%}\n.",[1],"question{font-size:",[0,32],";font-weight:600;left:",[0,20],";margin:auto;position:absolute;right:",[0,20],";word-break:break-word}\n.",[1],"cover-push-status-bottom{bottom:0;color:transparent;height:",[0,90],";position:absolute;width:100%;z-index:2}\n.",[1],"cover-push-status-text{bottom:0;color:#fff;font-size:",[0,24],";line-height:",[0,90],";padding-bottom:",[0,6],";position:absolute;text-align:center;width:100%;z-index:3}\n.",[1],"active{color:#1aad19}\n.",[1],"camera-container{overflow:hidden;position:relative}\n.",[1],"camera-mask{left:0;position:absolute;z-index:5}\n.",[1],"guide-overlay{background:linear-gradient(transparent,transparent);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"guide-overlay-shape{border-radius:50%;box-shadow:0 0 0 9999px #000;height:",[0,580],";left:calc(50% - ",[0,290],");position:absolute;top:",[0,238],";width:",[0,580],";z-index:2}\n.",[1],"LiveReflect1V1{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin:0 auto;width:90%}\n.",[1],"LiveReflect1V1 .",[1],"tip{margin:1.88rem 0 3rem}\n.",[1],"LiveReflect1V1 .",[1],"tip .",[1],"first-tip{font-size:",[0,44],";margin-bottom:1.2rem}\n.",[1],"LiveReflect1V1 .",[1],"tip .",[1],"middle-tip{font-size:",[0,28],";padding-bottom:1rem}\n.",[1],"LiveReflect1V1 .",[1],"img-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;padding-bottom:2.4rem}\n.",[1],"LiveReflect1V1 .",[1],"img-container wx-img{height:",[0,72],";margin-right:",[0,20],"}\n.",[1],"LiveReflect1V1 .",[1],"img-container .",[1],"rtlive-tips{height:",[0,72],";margin-right:",[0,20],";width:",[0,72],"}\n.",[1],"LiveReflect1V1.",[1],"theme-green .",[1],"img-container .",[1],"rtlive-tips{color:#1aad19}\n.",[1],"LiveReflect1V1.",[1],"theme-blue .",[1],"img-container .",[1],"rtlive-tips{color:#2d72f1}\n.",[1],"rtlive-tips1{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2772\x27 height\x3d\x2772\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M16 8a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v56a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V8Zm6 0a2 2 0 0 0-2 2v52a2 2 0 0 0 2 2h28a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-6.764a2 2 0 0 0-1.789 1.106l-.894 1.788A2 2 0 0 1 38.763 12h-5.527a2 2 0 0 1-1.789-1.106l-.894-1.788A2 2 0 0 0 28.763 8H22Zm6 28a8 8 0 0 1 8-8v16a8 8 0 0 1-8-8Zm8 12c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12Z\x27 fill\x3d\x27%232D72F1\x27/%3E%3C/svg%3E\x22);background-size:contain}\n.",[1],"rtlive-tip2{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2772\x27 height\x3d\x2772\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M36 2a2 2 0 0 0-2 2v6a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2Zm0 58a2 2 0 0 0-2 2v6a2 2 0 0 0 4 0v-6a2 2 0 0 0-2-2Zm20-24c0 11.046-8.954 20-20 20s-20-8.954-20-20 8.954-20 20-20 20 8.954 20 20ZM4 38a2 2 0 0 1 0-4h6a2 2 0 0 1 0 4H4Zm58 0a2 2 0 0 1 0-4h6a2 2 0 0 1 0 4h-6Zm-1.958-26.042a2 2 0 0 0-2.829 0l-4.242 4.243a2 2 0 1 0 2.828 2.828l4.243-4.242a2 2 0 0 0 0-2.829ZM19.029 52.971a2 2 0 0 0-2.828 0l-4.242 4.242a2 2 0 1 0 2.828 2.829l4.242-4.243a2 2 0 0 0 0-2.828Zm-7.07-38.184a2 2 0 1 1 2.828-2.829l4.242 4.243a2 2 0 0 1-2.828 2.828l-4.242-4.242ZM52.97 55.799a2 2 0 1 1 2.828-2.828l4.243 4.242a2 2 0 1 1-2.829 2.829l-4.242-4.243Z\x27 fill\x3d\x27%232D72F1\x27/%3E%3C/svg%3E\x22);background-size:contain}\n.",[1],"rtlive-tip3{background-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2772\x27 height\x3d\x2772\x27 fill\x3d\x27none\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath fill-rule\x3d\x27evenodd\x27 clip-rule\x3d\x27evenodd\x27 d\x3d\x27M15.078 54.608c1.459-1.352 3.38-2.208 5.643-2.737 6.006-1.412 9.006-4.77 9.536-5.476.53-.71.53-1.77.53-2.652 0-.256-.093-.51-.21-.832l-.002-.003c-.045-.123-.093-.255-.141-.401l-.177-.353c-.175-.531-.882-2.12-1.415-3.18 0-.178-.35-.709-.707-1.063a6.647 6.647 0 0 1-1.939-1.942c-1.237-2.12-.704-4.064.531-5.126v-.35c-.707-1.77-1.06-4.067-.884-6.894C26.02 20.418 28.846 16 36.084 16c7.242 0 10.065 4.593 10.242 7.599.176 2.827-.177 5.123-.886 7.069v.352c1.238.885 1.945 2.829.532 4.949-.882 1.058-1.411 1.59-1.942 1.942-.353.352-.704.885-.704 1.062-.535 1.061-1.238 2.827-1.413 3.181l-.178.353c-.176.353-.351.882-.351 1.236 0 1.06 0 1.942.53 2.652.527.705 3.605 4.064 9.61 5.476 2.3.52 4.164 1.295 5.553 2.562A27.893 27.893 0 0 0 64 36C64 20.536 51.464 8 36 8S8 20.536 8 36a27.895 27.895 0 0 0 7.078 18.608Zm-2.273 3.438A31.89 31.89 0 0 1 4 36C4 18.327 18.327 4 36 4c17.673 0 32 14.327 32 32a31.89 31.89 0 0 1-8.836 22.078A32.138 32.138 0 0 1 51.504 64 31.852 31.852 0 0 1 36 68c-5.8 0-11.238-1.543-15.928-4.24a32.128 32.128 0 0 1-7.265-5.712l-.002-.002Z\x27 fill\x3d\x27%232D72F1\x27/%3E%3C/svg%3E\x22);background-size:contain}\n.",[1],"LiveReflect1V1 .",[1],"img-container wx-p{font-size:",[0,32],"}\n.",[1],"LiveReflect1V1 wx-button{margin-bottom:",[0,60],";margin-top:",[0,30],"}\n.",[1],"LiveReflect1V1 .",[1],"reflect_avatar{-webkit-backface-visibility:hidden;border-radius:",[0,9999],";-webkit-border-radius:",[0,9999],";-moz-border-radius:",[0,9999],";-khtml-border-radius:",[0,9999],";-webkit-mask-image:-webkit-radial-gradient(circle,#fff 100%,#000 0);overflow:hidden;position:absolute;transform:translateY(0);-webkit-transform:translateY(0);z-index:3}\n.",[1],"LiveReflect1V1 .",[1],"reflect_avatar wx-audio,.",[1],"LiveReflect1V1 .",[1],"reflect_avatar wx-video,.",[1],"LiveReflect1V1 .",[1],"reflect_avatar\x3ewx-div{-moz-border-radius:",[0,9999],";border-radius:",[0,9999],";-khtml-border-radius:",[0,9999],";-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"LiveReflect1V1 .",[1],"top-tips{font-size:",[0,44],";height:",[0,176],";line-height:",[0,66],";margin:4.88rem 0 1.28rem;text-align:center;z-index:2}\n.",[1],"LiveReflect1V1 .",[1],"video-container{position:relative}\n.",[1],"LiveReflect1V1 .",[1],"video-container,.",[1],"LiveReflect1V1 .",[1],"video-container .",[1],"video-mask{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"LiveReflect1V1 .",[1],"video-container .",[1],"video-mask{-webkit-align-items:center;align-items:center;background-color:transparent;border-radius:100%;position:absolute;z-index:1}\n.",[1],"LiveReflect1V1 .",[1],"video-container .",[1],"video-mask wx-img{position:absolute;width:100%}\n.",[1],"LiveReflect1V1 .",[1],"video-container .",[1],"video-loading{bottom:0;margin:auto;position:absolute;top:0;z-index:4}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/RTLive/RTLive.wxss:1:8271)",{path:"./verify_mpsdk/components/flow/RTLive/RTLive.wxss"});
}$gwx0_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_15 || [];
function gz$gwx0_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'theme']],[3,' result']])
Z([[7],[3,'loading']])
Z([[2,'==='],[[6],[[7],[3,'resultInfo']],[3,'pageType']],[1,'IntentionVerify']])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'success']])
Z([a,[3,'icon-box '],z[0][1]])
Z([3,'icon-box-img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'theme-green']],[1,'#1aad19'],[1,'#0079ff']])
Z([3,'93'])
Z([3,'success'])
Z([3,'icon-box-ctn'])
Z([3,'icon-box-title'])
Z([3,'采集完成'])
Z([3,'bottom-btns'])
Z([3,'asrResultFinish'])
Z([3,'common-btn w100 pdd0'])
Z([3,'primary'])
Z([3,'下一步'])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'error']])
Z([3,'icon-box'])
Z(z[5])
Z(z[7])
Z([3,'warn'])
Z(z[9])
Z(z[10])
Z([a,[[7],[3,'resultMsg']]])
Z([[7],[3,'showTryBtn']])
Z(z[12])
Z([[2,'!=='],[[7],[3,'resultCode']],[1,3104]])
Z([3,'handleCheckVoice'])
Z([3,'btn-checkVoice common-btn'])
Z([3,'true'])
Z([3,'margin-right:20px'])
Z(z[15])
Z([3,'检测麦克风'])
Z([3,'failReVerify'])
Z([3,'common-btn'])
Z(z[15])
Z([3,'重新尝试'])
Z(z[12])
Z(z[13])
Z([3,'common-btn w100'])
Z(z[15])
Z([3,'退出检测'])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'loading']])
Z([3,'loading'])
Z([3,'loading-img'])
Z([3,'rotate-img'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/others/20200615194418_YXoS5wuxyu.png'])
Z([3,'loading-text'])
Z([3,'Loading...'])
Z([[2,'==='],[[6],[[7],[3,'resultInfo']],[3,'code']],[1,0]])
Z(z[8])
Z([3,'verifyResultTop'])
Z([3,'75'])
Z(z[8])
Z([3,'verifyResultSuccess'])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'success']],[3,'successTitle']]])
Z([3,'verifyResultHint'])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'success']],[3,'successTips']]])
Z(z[57])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'success']],[3,'successTips2']]])
Z([3,'index-btn'])
Z([3,'margin-top:135rpx'])
Z([3,'successGoToNext'])
Z(z[35])
Z([3,'btn-hover'])
Z(z[15])
Z(z[16])
Z([3,'fail'])
Z([[6],[[7],[3,'resultInfo']],[3,'img']])
Z([3,'verifyFailTop'])
Z(z[69])
Z([3,'width: 180px;height: 113px;'])
Z([3,'verifyFailWarn'])
Z(z[5])
Z([3,'20'])
Z(z[21])
Z([3,'margin-left:8px;'])
Z([a,[3,'验证失败: '],[[6],[[7],[3,'resultInfo']],[3,'msg']]])
Z(z[52])
Z(z[53])
Z(z[21])
Z(z[55])
Z([3,'width:auto;padding:0 20px;'])
Z([a,z[78][1],z[78][2]])
Z([[2,'!'],[[6],[[7],[3,'resultInfo']],[3,'img']]])
Z([[6],[[7],[3,'resultInfo']],[3,'tips1']])
Z([a,[3,'verifyResultHint '],[[2,'?:'],[[6],[[7],[3,'resultInfo']],[3,'isTips1Color']],[1,'color-blue'],[1,'']]])
Z([3,'margin-bottom:1px;'])
Z([a,[[6],[[7],[3,'resultInfo']],[3,'tips1']]])
Z([[6],[[7],[3,'resultInfo']],[3,'tips2']])
Z(z[57])
Z([a,[[6],[[7],[3,'resultInfo']],[3,'tips2']]])
Z(z[61])
Z(z[62])
Z([[2,'!'],[[7],[3,'isHideRetry']]])
Z(z[34])
Z(z[35])
Z(z[65])
Z(z[15])
Z([a,[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'failpage']],[3,'RetryBtnText']]])
Z([[2,'!=='],[[6],[[7],[3,'resultInfo']],[3,'pageType']],[1,'Livingbody']])
Z([3,'handleBack'])
Z(z[35])
Z(z[65])
Z([3,'margin-top:40rpx'])
Z(z[15])
Z([3,'退出验证'])
Z([[2,'==='],[[6],[[7],[3,'resultInfo']],[3,'pageType']],[1,'Livingbody']])
Z([[2,'==='],[[7],[3,'livingbodyType']],[1,0]])
Z([3,'switchfailModal'])
Z([3,'page-body-link'])
Z([3,'switchTab'])
Z([3,'margin-top:10px;'])
Z([3,'查看规范视频'])
Z([3,'verifyBackToIndex'])
Z([3,'page-body-link color'])
Z([3,'margin-top:3px'])
Z([3,'回到首页'])
Z([3,'index-risk-tip'])
Z([[7],[3,'is_modal_showing']])
Z(z[110])
Z([3,'我知道了'])
Z([1,0.8])
Z([1,false])
Z([3,'transparent'])
Z([3,'规范视频'])
Z([3,'livingbody-dialog-bg'])
Z(z[30])
Z(z[124])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/video/number.mp4'])
Z([3,'width:100%;margin-top:4px;'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_15=true;
var x=['./verify_mpsdk/components/flow/Result/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_15_1()
var lEN=_n('view')
_rz(z,lEN,'class',0,e,s,gg)
var aFN=_v()
_(lEN,aFN)
if(_oz(z,1,e,s,gg)){aFN.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){aFN.wxVkey=2
var eHN=_v()
_(aFN,eHN)
if(_oz(z,3,e,s,gg)){eHN.wxVkey=1
var xKN=_n('view')
_rz(z,xKN,'class',4,e,s,gg)
var oLN=_mz(z,'icon',['class',5,'color',1,'size',2,'type',3],[],e,s,gg)
_(xKN,oLN)
var fMN=_n('view')
_rz(z,fMN,'class',9,e,s,gg)
var cNN=_n('view')
_rz(z,cNN,'class',10,e,s,gg)
var hON=_oz(z,11,e,s,gg)
_(cNN,hON)
_(fMN,cNN)
_(xKN,fMN)
var oPN=_n('view')
_rz(z,oPN,'class',12,e,s,gg)
var cQN=_mz(z,'button',['bindtap',13,'class',1,'type',2],[],e,s,gg)
var oRN=_oz(z,16,e,s,gg)
_(cQN,oRN)
_(oPN,cQN)
_(xKN,oPN)
_(eHN,xKN)
}
var bIN=_v()
_(aFN,bIN)
if(_oz(z,17,e,s,gg)){bIN.wxVkey=1
var lSN=_n('view')
_rz(z,lSN,'class',18,e,s,gg)
var tUN=_mz(z,'icon',['class',19,'size',1,'type',2],[],e,s,gg)
_(lSN,tUN)
var eVN=_n('view')
_rz(z,eVN,'class',22,e,s,gg)
var bWN=_n('view')
_rz(z,bWN,'class',23,e,s,gg)
var oXN=_oz(z,24,e,s,gg)
_(bWN,oXN)
_(eVN,bWN)
_(lSN,eVN)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,25,e,s,gg)){aTN.wxVkey=1
var xYN=_n('view')
_rz(z,xYN,'class',26,e,s,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,27,e,s,gg)){oZN.wxVkey=1
var f1N=_mz(z,'button',['bindtap',28,'class',1,'plain',2,'style',3,'type',4],[],e,s,gg)
var c2N=_oz(z,33,e,s,gg)
_(f1N,c2N)
_(oZN,f1N)
}
var h3N=_mz(z,'button',['bindtap',34,'class',1,'type',2],[],e,s,gg)
var o4N=_oz(z,37,e,s,gg)
_(h3N,o4N)
_(xYN,h3N)
oZN.wxXCkey=1
_(aTN,xYN)
}
else{aTN.wxVkey=2
var c5N=_n('view')
_rz(z,c5N,'class',38,e,s,gg)
var o6N=_mz(z,'button',['bindtap',39,'class',1,'type',2],[],e,s,gg)
var l7N=_oz(z,42,e,s,gg)
_(o6N,l7N)
_(c5N,o6N)
_(aTN,c5N)
}
aTN.wxXCkey=1
_(bIN,lSN)
}
var oJN=_v()
_(aFN,oJN)
if(_oz(z,43,e,s,gg)){oJN.wxVkey=1
var a8N=_n('view')
_rz(z,a8N,'class',44,e,s,gg)
var t9N=_n('view')
_rz(z,t9N,'class',45,e,s,gg)
var e0N=_mz(z,'image',['class',46,'src',1],[],e,s,gg)
_(t9N,e0N)
_(a8N,t9N)
var bAO=_n('view')
_rz(z,bAO,'class',48,e,s,gg)
var oBO=_oz(z,49,e,s,gg)
_(bAO,oBO)
_(a8N,bAO)
_(oJN,a8N)
}
eHN.wxXCkey=1
bIN.wxXCkey=1
oJN.wxXCkey=1
}
else{aFN.wxVkey=3
var xCO=_v()
_(aFN,xCO)
if(_oz(z,50,e,s,gg)){xCO.wxVkey=1
var oDO=_n('view')
_rz(z,oDO,'class',51,e,s,gg)
var fEO=_n('view')
_rz(z,fEO,'class',52,e,s,gg)
var cFO=_mz(z,'icon',['size',53,'type',1],[],e,s,gg)
_(fEO,cFO)
_(oDO,fEO)
var hGO=_n('view')
_rz(z,hGO,'class',55,e,s,gg)
var oHO=_oz(z,56,e,s,gg)
_(hGO,oHO)
_(oDO,hGO)
var cIO=_n('view')
_rz(z,cIO,'class',57,e,s,gg)
var oJO=_oz(z,58,e,s,gg)
_(cIO,oJO)
_(oDO,cIO)
var lKO=_n('view')
_rz(z,lKO,'class',59,e,s,gg)
var aLO=_oz(z,60,e,s,gg)
_(lKO,aLO)
_(oDO,lKO)
var tMO=_mz(z,'view',['class',61,'style',1],[],e,s,gg)
var eNO=_mz(z,'button',['bindtap',63,'class',1,'hoverClass',2,'type',3],[],e,s,gg)
var bOO=_oz(z,67,e,s,gg)
_(eNO,bOO)
_(tMO,eNO)
_(oDO,tMO)
_(xCO,oDO)
}
else{xCO.wxVkey=2
var oPO=_n('view')
_rz(z,oPO,'class',68,e,s,gg)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,69,e,s,gg)){xQO.wxVkey=1
var cTO=_n('view')
_rz(z,cTO,'class',70,e,s,gg)
var hUO=_mz(z,'image',['src',71,'style',1],[],e,s,gg)
_(cTO,hUO)
_(xQO,cTO)
var oVO=_n('view')
_rz(z,oVO,'class',73,e,s,gg)
var cWO=_mz(z,'icon',['class',74,'size',1,'type',2],[],e,s,gg)
_(oVO,cWO)
var oXO=_n('view')
_rz(z,oXO,'style',77,e,s,gg)
var lYO=_oz(z,78,e,s,gg)
_(oXO,lYO)
_(oVO,oXO)
_(xQO,oVO)
}
else{xQO.wxVkey=2
var aZO=_n('view')
_rz(z,aZO,'class',79,e,s,gg)
var t1O=_mz(z,'icon',['size',80,'type',1],[],e,s,gg)
_(aZO,t1O)
_(xQO,aZO)
var e2O=_mz(z,'view',['class',82,'style',1],[],e,s,gg)
var b3O=_oz(z,84,e,s,gg)
_(e2O,b3O)
_(xQO,e2O)
}
var oRO=_v()
_(oPO,oRO)
if(_oz(z,85,e,s,gg)){oRO.wxVkey=1
var o4O=_v()
_(oRO,o4O)
if(_oz(z,86,e,s,gg)){o4O.wxVkey=1
var o6O=_mz(z,'view',['class',87,'style',1],[],e,s,gg)
var f7O=_oz(z,89,e,s,gg)
_(o6O,f7O)
_(o4O,o6O)
}
var x5O=_v()
_(oRO,x5O)
if(_oz(z,90,e,s,gg)){x5O.wxVkey=1
var c8O=_n('view')
_rz(z,c8O,'class',91,e,s,gg)
var h9O=_oz(z,92,e,s,gg)
_(c8O,h9O)
_(x5O,c8O)
}
o4O.wxXCkey=1
x5O.wxXCkey=1
}
var o0O=_mz(z,'view',['class',93,'style',1],[],e,s,gg)
var cAP=_v()
_(o0O,cAP)
if(_oz(z,95,e,s,gg)){cAP.wxVkey=1
var lCP=_mz(z,'button',['bindtap',96,'class',1,'hoverClass',2,'type',3],[],e,s,gg)
var aDP=_oz(z,100,e,s,gg)
_(lCP,aDP)
_(cAP,lCP)
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,101,e,s,gg)){oBP.wxVkey=1
var tEP=_mz(z,'button',['plain',-1,'bindtap',102,'class',1,'hoverClass',2,'style',3,'type',4],[],e,s,gg)
var eFP=_oz(z,107,e,s,gg)
_(tEP,eFP)
_(oBP,tEP)
}
cAP.wxXCkey=1
oBP.wxXCkey=1
_(oPO,o0O)
var fSO=_v()
_(oPO,fSO)
if(_oz(z,108,e,s,gg)){fSO.wxVkey=1
var bGP=_v()
_(fSO,bGP)
if(_oz(z,109,e,s,gg)){bGP.wxVkey=1
var oHP=_mz(z,'view',['bindtap',110,'class',1,'openType',2,'style',3],[],e,s,gg)
var xIP=_oz(z,114,e,s,gg)
_(oHP,xIP)
_(bGP,oHP)
}
var oJP=_mz(z,'view',['bindtap',115,'class',1,'style',2],[],e,s,gg)
var fKP=_oz(z,118,e,s,gg)
_(oJP,fKP)
_(fSO,oJP)
bGP.wxXCkey=1
}
xQO.wxXCkey=1
oRO.wxXCkey=1
fSO.wxXCkey=1
_(xCO,oPO)
}
var cLP=_n('view')
_rz(z,cLP,'class',119,e,s,gg)
var hMP=_n('slot')
_(cLP,hMP)
_(aFN,cLP)
xCO.wxXCkey=1
}
var tGN=_v()
_(lEN,tGN)
if(_oz(z,120,e,s,gg)){tGN.wxVkey=1
var oNP=_mz(z,'dialog',['bindconfirm',121,'confirmText',1,'opacity',2,'showCancel',3,'theme',4,'title',5],[],e,s,gg)
var cOP=_n('view')
_rz(z,cOP,'class',127,e,s,gg)
var oPP=_mz(z,'video',['autoplay',128,'showFullscreenBtn',1,'src',2,'style',3],[],e,s,gg)
_(cOP,oPP)
_(oNP,cOP)
_(tGN,oNP)
}
aFN.wxXCkey=1
tGN.wxXCkey=1
tGN.wxXCkey=3
_(r,lEN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Result/result.wxml'] = [$gwx0_XC_15, './verify_mpsdk/components/flow/Result/result.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Result/result.wxml'] = $gwx0_XC_15( './verify_mpsdk/components/flow/Result/result.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Result/result.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"verifyResultTop{margin-bottom:",[0,60],";margin-top:",[0,160],";text-align:center;width:100%}\n.",[1],"verifyResultSuccess{font-size:",[0,34],";font-weight:400;margin-bottom:",[0,10],";text-align:center;width:100%}\n.",[1],"index-btn{margin-left:20%;width:60%}\n.",[1],"verifyResultHint{color:#999;font-size:",[0,28],";padding:0 ",[0,40],";text-align:center}\n.",[1],"verifyFailWarn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,34],";font-weight:400;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,10],";padding:0 ",[0,40],";text-align:center}\n.",[1],"verifyFailTop{margin:",[0,126]," 0 ",[0,50],";text-align:center;width:100%}\n.",[1],"icon-box{height:calc(100vh - ",[0,160],");position:relative;text-align:center;width:100vw}\n.",[1],"icon-box-ctn,.",[1],"icon-box-img{margin-top:",[0,120],"}\n.",[1],"icon-box-ctn .",[1],"icon-box-content{margin-top:",[0,60],"}\n.",[1],"bottom-btns{bottom:8vh;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;margin-left:10%;width:80%;z-index:3}\n.",[1],"bottom-btns,.",[1],"loading{display:-webkit-flex;display:flex;position:absolute}\n.",[1],"loading{background:rgba(0,0,0,.6);border-radius:",[0,12],";color:#fff;-webkit-flex-direction:column;flex-direction:column;height:",[0,250],";left:50vw;padding:",[0,40],";top:30vh;-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:",[0,300],"}\n.",[1],"loading-img{-webkit-align-items:center;align-items:center;-webkit-animation:rotate 2s linear infinite;animation:rotate 2s linear infinite;display:-webkit-flex;display:flex;height:",[0,200],";-webkit-justify-content:center;justify-content:center}\n.",[1],"rotate-img{height:",[0,160],";width:",[0,160],"}\n.",[1],"loading-text{padding-top:",[0,40],";text-align:center;width:100%}\n.",[1],"page-body-link{font-size:",[0,24],";margin-top:",[0,130],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/Result/result.wxss:1:848)",{path:"./verify_mpsdk/components/flow/Result/result.wxss"});
}$gwx0_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_16 || [];
function gz$gwx0_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'verify-white-bg '],[[7],[3,'theme']]])
Z([3,'sms-top'])
Z([3,'risk-tip-container'])
Z([3,'sms-top-sec'])
Z([3,'sms-top-phone'])
Z([3,'sms-input-title'])
Z([3,'手机号'])
Z([3,'sms-ts-input'])
Z([3,'phoneNumChanged'])
Z([3,'true'])
Z([3,'11'])
Z([3,'phoneNum'])
Z([3,'请输入手机号'])
Z([3,'number'])
Z([[7],[3,'is60sGap']])
Z([3,'sms-ts-btn'])
Z([a,[3,'倒计时'],[[7],[3,'gapSec']],[3,'s']])
Z([[7],[3,'isEnableSendSms']])
Z([3,'sendVerifyCodeReq'])
Z([3,'sms-ts-btn color'])
Z([a,[[7],[3,'sendSmsTtitle']]])
Z(z[15])
Z([a,z[20][1]])
Z(z[3])
Z(z[5])
Z([3,'验证码'])
Z(z[7])
Z([3,'verifyCodeChanged'])
Z([3,'4'])
Z([3,'verifyCode'])
Z([3,'请输入验证码'])
Z(z[13])
Z([3,'hint-error'])
Z([a,[[7],[3,'hintError']]])
Z([3,'sms-bottom'])
Z([3,'index-btn'])
Z([3,'smsToNext'])
Z([3,'common-btn'])
Z([[7],[3,'isForbiddenSmsBtn']])
Z([3,'common-btn-hover'])
Z([3,'primary'])
Z([3,'下一步'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_16=true;
var x=['./verify_mpsdk/components/flow/Sms/sms.wxml','../../../templates/riskTip/riskTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_16_1()
var aRP=e_[x[0]].i
_ai(aRP,x[1],e_,x[0],1,1)
var tSP=_n('view')
_rz(z,tSP,'class',0,e,s,gg)
var eTP=_n('view')
_rz(z,eTP,'class',1,e,s,gg)
var bUP=_n('view')
_rz(z,bUP,'class',2,e,s,gg)
var oVP=_n('slot')
_(bUP,oVP)
_(eTP,bUP)
var xWP=_mz(z,'view',['class',3,'id',1],[],e,s,gg)
var fYP=_n('view')
_rz(z,fYP,'class',5,e,s,gg)
var cZP=_oz(z,6,e,s,gg)
_(fYP,cZP)
_(xWP,fYP)
var h1P=_n('view')
_rz(z,h1P,'class',7,e,s,gg)
var o2P=_mz(z,'input',['bindinput',8,'focus',1,'maxlength',2,'name',3,'placeholder',4,'type',5],[],e,s,gg)
_(h1P,o2P)
_(xWP,h1P)
var oXP=_v()
_(xWP,oXP)
if(_oz(z,14,e,s,gg)){oXP.wxVkey=1
var c3P=_n('view')
var o4P=_n('view')
_rz(z,o4P,'class',15,e,s,gg)
var l5P=_oz(z,16,e,s,gg)
_(o4P,l5P)
_(c3P,o4P)
_(oXP,c3P)
}
else{oXP.wxVkey=2
var a6P=_n('view')
var t7P=_v()
_(a6P,t7P)
if(_oz(z,17,e,s,gg)){t7P.wxVkey=1
var e8P=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var b9P=_oz(z,20,e,s,gg)
_(e8P,b9P)
_(t7P,e8P)
}
else{t7P.wxVkey=2
var o0P=_n('view')
_rz(z,o0P,'class',21,e,s,gg)
var xAQ=_oz(z,22,e,s,gg)
_(o0P,xAQ)
_(t7P,o0P)
}
t7P.wxXCkey=1
_(oXP,a6P)
}
oXP.wxXCkey=1
_(eTP,xWP)
var oBQ=_n('view')
_rz(z,oBQ,'class',23,e,s,gg)
var fCQ=_n('view')
_rz(z,fCQ,'class',24,e,s,gg)
var cDQ=_oz(z,25,e,s,gg)
_(fCQ,cDQ)
_(oBQ,fCQ)
var hEQ=_n('view')
_rz(z,hEQ,'class',26,e,s,gg)
var oFQ=_mz(z,'input',['bindinput',27,'maxlength',1,'name',2,'placeholder',3,'type',4],[],e,s,gg)
_(hEQ,oFQ)
_(oBQ,hEQ)
_(eTP,oBQ)
var cGQ=_n('view')
_rz(z,cGQ,'class',32,e,s,gg)
var oHQ=_oz(z,33,e,s,gg)
_(cGQ,oHQ)
_(eTP,cGQ)
_(tSP,eTP)
var lIQ=_n('view')
_rz(z,lIQ,'class',34,e,s,gg)
var aJQ=_n('view')
_rz(z,aJQ,'class',35,e,s,gg)
var tKQ=_mz(z,'button',['bindtap',36,'class',1,'disabled',2,'hoverClass',3,'type',4],[],e,s,gg)
var eLQ=_oz(z,41,e,s,gg)
_(tKQ,eLQ)
_(aJQ,tKQ)
_(lIQ,aJQ)
_(tSP,lIQ)
_(r,tSP)
aRP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Sms/sms.wxml'] = [$gwx0_XC_16, './verify_mpsdk/components/flow/Sms/sms.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Sms/sms.wxml'] = $gwx0_XC_16( './verify_mpsdk/components/flow/Sms/sms.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/Sms/sms.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"sms-top{background:#fff;margin:0 auto;width:86%}\n.",[1],"sms-top-sec{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n#sms-top-phone,.",[1],"sms-top-sec{border-bottom:",[0,2]," solid #e4e4e4;height:",[0,130],";margin:0 auto}\n.",[1],"sms-ts-img{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"sms-ts-img wx-image{height:",[0,50],";margin-right:",[0,32],";width:",[0,40],"}\n.",[1],"sms-ts-input{-webkit-flex:1;flex:1}\n.",[1],"sms-ts-btn{color:#999;font-size:",[0,32],";min-width:",[0,200],";padding:",[0,20]," 0;text-align:right}\n.",[1],"sms-ts-btn-enable{color:#1aad19}\n.",[1],"sms-input-title{color:#999;font-size:16px;width:",[0,160],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/Sms/sms.wxss:1:1613)",{path:"./verify_mpsdk/components/flow/Sms/sms.wxss"});
}$gwx0_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_17 || [];
function gz$gwx0_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showAuthGuide']]])
Z([a,[3,'fix-full-page '],[[7],[3,'theme']],[3,' '],[[2,'?:'],[[7],[3,'verifyPageLoading']],[1,'fullpageloading'],[1,'']]])
Z([a,[3,'background-color: '],[[2,'?:'],[[6],[[7],[3,'rtLive']],[3,'isChangeColor']],[[6],[[7],[3,'rtLive']],[3,'currentColor']],[1,'transparent']]])
Z([3,'getCurrentIndex'])
Z([[7],[3,'cmsConfig']])
Z([[7],[3,'curPage']])
Z([[6],[[7],[3,'rtLive']],[3,'isChangeColor']])
Z([[7],[3,'navTipTitle']])
Z([[7],[3,'stepList']])
Z(z[1][2])
Z([[2,'&&'],[[7],[3,'curPage']],[[2,'!=='],[[7],[3,'curPage']],[1,'Index']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'curPage']],[1,'Index']],[[2,'!'],[[6],[[7],[3,'cmsConfig']],[3,'IsHideIndexAlways']]]])
Z([3,'nextFlow'])
Z(z[4])
Z(z[1][2])
Z([[7],[3,'token']])
Z([[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']])
Z([[8],'riskTip',[[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']]])
Z([3,'riskTip'])
Z([[2,'==='],[[7],[3,'curPage']],[1,'Sms']])
Z(z[12])
Z(z[4])
Z(z[1][2])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'==='],[[7],[3,'curPage']],[1,'Ocr']])
Z(z[12])
Z([3,'onNotify'])
Z(z[4])
Z([3,'ocr-flow'])
Z(z[1][2])
Z([[7],[3,'themeLayout']])
Z(z[15])
Z([3,'default'])
Z(z[16])
Z([[9],[[8],'riskTip',[[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']]],[[8],'isCoverView',[1,false]]])
Z(z[18])
Z([3,'cover'])
Z(z[16])
Z([[9],[[8],'riskTip',[[6],[[6],[[7],[3,'cmsConfig']],[3,'Common']],[3,'RiskTip']]],[[8],'isCoverView',[1,true]]])
Z(z[18])
Z([[2,'==='],[[7],[3,'curPage']],[1,'Livingbody']])
Z(z[12])
Z(z[29])
Z(z[4])
Z([[7],[3,'isInfinityDisplay']])
Z([[7],[3,'livingbody']])
Z([[7],[3,'livingbodyType']])
Z(z[1][2])
Z(z[33])
Z(z[15])
Z(z[35])
Z(z[16])
Z(z[37])
Z(z[18])
Z(z[39])
Z(z[16])
Z(z[41])
Z(z[18])
Z([[2,'==='],[[7],[3,'curPage']],[1,'Result']])
Z([3,'handleBack'])
Z([3,'handleRetry'])
Z([3,'exitVerify'])
Z([3,'checkVoice'])
Z([[7],[3,'bizData']])
Z(z[4])
Z(z[49])
Z([[7],[3,'resultInfo']])
Z([[7],[3,'retryType']])
Z([[6],[[7],[3,'cmsConfig']],[3,'page']])
Z(z[1][2])
Z(z[15])
Z([[2,'==='],[[7],[3,'curPage']],[1,'RTLive']])
Z([3,'handleShowAuthGuide'])
Z([3,'handleChangeColor'])
Z([3,'handleDownGrade'])
Z(z[12])
Z(z[29])
Z(z[4])
Z([3,'rtlive'])
Z([[7],[3,'needGuid']])
Z([[7],[3,'rtLiveToken']])
Z(z[1][2])
Z(z[15])
Z([[2,'==='],[[7],[3,'curPage']],[1,'IntentionVerify']])
Z(z[12])
Z(z[4])
Z(z[1][2])
Z(z[15])
Z([[2,'==='],[[7],[3,'curPage']],[1,'Voice']])
Z(z[12])
Z([3,'handleStartIntention'])
Z(z[4])
Z(z[1][2])
Z(z[15])
Z([[2,'&&'],[[2,'==='],[[7],[3,'curPage']],[1,'WebIntention']],[[7],[3,'IntentionVerifyUrl']]])
Z([3,'handleIntentionExit'])
Z([[7],[3,'IntentionVerifyUrl']])
Z([[2,'==='],[[7],[3,'curPage']],[1,'NativeIntention']])
Z(z[98])
Z(z[4])
Z([[7],[3,'curIndex']])
Z([3,'intention-interactive'])
Z(z[7])
Z(z[8])
Z(z[15])
Z([[7],[3,'showErrorMsg']])
Z([3,'switchDialog'])
Z([[6],[[7],[3,'ErrorDialogConfig']],[3,'confirmColor']])
Z([3,'我知道了'])
Z([1,false])
Z([1,true])
Z([[6],[[7],[3,'err']],[3,'ErrorMsg']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'OCR识别失败']],[[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'证件日期识别失败']]])
Z([3,'weui-dialog__hd'])
Z([3,'margin-bottom:0'])
Z([[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'OCR识别失败']])
Z([3,'color:#989898;'])
Z([3,'请根据规范重新拍摄'])
Z([[2,'=='],[[6],[[7],[3,'err']],[3,'error_msg']],[1,'证件日期识别失败']])
Z(z[119])
Z([3,'请按规范重新拍摄'])
Z([3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/ocr-fail.png'])
Z([3,'width:100%;height:150px;margin:50rpx 0;'])
Z([[7],[3,'showAuthGuide']])
Z([1,0.8])
Z(z[112])
Z(z[112])
Z([3,'transparent'])
Z([3,'授权出错'])
Z([3,'padding:0 0.8em 0.8em;min-height:40px;font-size:15px;line-height:1.3;word-wrap:break-word;word-break:break-all;color:#999999;'])
Z([3,'请您按照指引关闭并清除小程序后，再重新打开。'])
Z([3,'margin:20rpx 0'])
Z([3,'参考视频:'])
Z([3,'contain'])
Z([[2,'||'],[[6],[[6],[[6],[[7],[3,'cmsConfig']],[3,'page']],[3,'rtLive']],[3,'denyGuideVideo']],[1,'https://faceid-h5-1254418846.cos.ap-guangzhou.myqcloud.com/mp_verify_sdk/images/video/del-sdk.mov']])
Z([3,'width:100%'])
Z([3,'cus-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_17=true;
var x=['./verify_mpsdk/index/index.wxml','../templates/riskTip/riskTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_17_1()
var oNQ=e_[x[0]].i
_ai(oNQ,x[1],e_,x[0],1,1)
var xOQ=_v()
_(r,xOQ)
if(_oz(z,0,e,s,gg)){xOQ.wxVkey=1
var cRQ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var x3Q=_mz(z,'navtip',['bind:getCurrentIndex',3,'cmsConfig',1,'curPage',2,'isShowBlock',3,'navTipTitle',4,'stepList',5,'theme',6,'visible',7],[],e,s,gg)
_(cRQ,x3Q)
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,11,e,s,gg)){hSQ.wxVkey=1
var o4Q=_mz(z,'flow-index',['bind:next',12,'cmsConfig',1,'theme',2,'token',3],[],e,s,gg)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,16,e,s,gg)){f5Q.wxVkey=1
var c6Q=_v()
_(f5Q,c6Q)
var h7Q=_oz(z,18,e,s,gg)
var o8Q=_gd(x[0],h7Q,e_,d_)
if(o8Q){
var c9Q=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
c6Q.wxXCkey=3
o8Q(c9Q,c9Q,c6Q,gg)
gg.f=cur_globalf
}
else _w(h7Q,x[0],1,711)
}
f5Q.wxXCkey=1
_(hSQ,o4Q)
}
var oTQ=_v()
_(cRQ,oTQ)
if(_oz(z,19,e,s,gg)){oTQ.wxVkey=1
var o0Q=_mz(z,'flow-sms',['bind:next',20,'cmsConfig',1,'theme',2,'token',3],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,24,e,s,gg)){lAR.wxVkey=1
var aBR=_v()
_(lAR,aBR)
var tCR=_oz(z,26,e,s,gg)
var eDR=_gd(x[0],tCR,e_,d_)
if(eDR){
var bER=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
aBR.wxXCkey=3
eDR(bER,bER,aBR,gg)
gg.f=cur_globalf
}
else _w(tCR,x[0],1,978)
}
lAR.wxXCkey=1
_(oTQ,o0Q)
}
var cUQ=_v()
_(cRQ,cUQ)
if(_oz(z,27,e,s,gg)){cUQ.wxVkey=1
var oFR=_mz(z,'flow-ocr',['bind:next',28,'bind:notify',1,'cmsConfig',2,'id',3,'theme',4,'themeLayout',5,'token',6],[],e,s,gg)
var xGR=_n('view')
_rz(z,xGR,'slot',35,e,s,gg)
var oHR=_v()
_(xGR,oHR)
if(_oz(z,36,e,s,gg)){oHR.wxVkey=1
var fIR=_v()
_(oHR,fIR)
var cJR=_oz(z,38,e,s,gg)
var hKR=_gd(x[0],cJR,e_,d_)
if(hKR){
var oLR=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
fIR.wxXCkey=3
hKR(oLR,oLR,fIR,gg)
gg.f=cur_globalf
}
else _w(cJR,x[0],1,1331)
}
oHR.wxXCkey=1
_(oFR,xGR)
var cMR=_n('cover-view')
_rz(z,cMR,'slot',39,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,40,e,s,gg)){oNR.wxVkey=1
var lOR=_v()
_(oNR,lOR)
var aPR=_oz(z,42,e,s,gg)
var tQR=_gd(x[0],aPR,e_,d_)
if(tQR){
var eRR=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
lOR.wxXCkey=3
tQR(eRR,eRR,lOR,gg)
gg.f=cur_globalf
}
else _w(aPR,x[0],1,1498)
}
oNR.wxXCkey=1
_(oFR,cMR)
_(cUQ,oFR)
}
var oVQ=_v()
_(cRQ,oVQ)
if(_oz(z,43,e,s,gg)){oVQ.wxVkey=1
var bSR=_mz(z,'flow-livingbody',['bind:next',44,'bind:notify',1,'cmsConfig',2,'isInfinityDisplay',3,'livingbody',4,'livingbodyType',5,'theme',6,'themeLayout',7,'token',8],[],e,s,gg)
var oTR=_n('view')
_rz(z,oTR,'slot',53,e,s,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,54,e,s,gg)){xUR.wxVkey=1
var oVR=_v()
_(xUR,oVR)
var fWR=_oz(z,56,e,s,gg)
var cXR=_gd(x[0],fWR,e_,d_)
if(cXR){
var hYR=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
oVR.wxXCkey=3
cXR(hYR,hYR,oVR,gg)
gg.f=cur_globalf
}
else _w(fWR,x[0],1,1988)
}
xUR.wxXCkey=1
_(bSR,oTR)
var oZR=_n('cover-view')
_rz(z,oZR,'slot',57,e,s,gg)
var c1R=_v()
_(oZR,c1R)
if(_oz(z,58,e,s,gg)){c1R.wxVkey=1
var o2R=_v()
_(c1R,o2R)
var l3R=_oz(z,60,e,s,gg)
var a4R=_gd(x[0],l3R,e_,d_)
if(a4R){
var t5R=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
o2R.wxXCkey=3
a4R(t5R,t5R,o2R,gg)
gg.f=cur_globalf
}
else _w(l3R,x[0],1,2155)
}
c1R.wxXCkey=1
_(bSR,oZR)
_(oVQ,bSR)
}
var lWQ=_v()
_(cRQ,lWQ)
if(_oz(z,61,e,s,gg)){lWQ.wxVkey=1
var e6R=_mz(z,'flow-result',['bind:back',62,'bind:retry',1,'bind:success',2,'bind:voice',3,'bizData',4,'cmsConfig',5,'livingbodyType',6,'resultInfo',7,'retryType',8,'successInfo',9,'theme',10,'token',11],[],e,s,gg)
_(lWQ,e6R)
}
var aXQ=_v()
_(cRQ,aXQ)
if(_oz(z,74,e,s,gg)){aXQ.wxVkey=1
var b7R=_mz(z,'flow-rt-live',['bind:authError',75,'bind:colorChange',1,'bind:downGrade',2,'bind:next',3,'bind:notify',4,'cmsConfig',5,'id',6,'needGuid',7,'rtLiveToken',8,'theme',9,'token',10],[],e,s,gg)
_(aXQ,b7R)
}
var tYQ=_v()
_(cRQ,tYQ)
if(_oz(z,86,e,s,gg)){tYQ.wxVkey=1
var o8R=_mz(z,'flow-intention-verify',['bind:next',87,'cmsConfig',1,'theme',2,'token',3],[],e,s,gg)
_(tYQ,o8R)
}
var eZQ=_v()
_(cRQ,eZQ)
if(_oz(z,91,e,s,gg)){eZQ.wxVkey=1
var x9R=_mz(z,'flow-intention-voice',['bind:next',92,'bind:retry',1,'cmsConfig',2,'theme',3,'token',4],[],e,s,gg)
_(eZQ,x9R)
}
var b1Q=_v()
_(cRQ,b1Q)
if(_oz(z,97,e,s,gg)){b1Q.wxVkey=1
var o0R=_mz(z,'flow-intention-web',['bind:exitIntention',98,'src',1],[],e,s,gg)
_(b1Q,o0R)
}
var o2Q=_v()
_(cRQ,o2Q)
if(_oz(z,100,e,s,gg)){o2Q.wxVkey=1
var fAS=_mz(z,'flow-intention-interactive',['bind:exitIntention',101,'config',1,'curIndex',2,'id',3,'navTipTitle',4,'stepList',5,'token',6],[],e,s,gg)
_(o2Q,fAS)
}
hSQ.wxXCkey=1
hSQ.wxXCkey=3
oTQ.wxXCkey=1
oTQ.wxXCkey=3
cUQ.wxXCkey=1
cUQ.wxXCkey=3
oVQ.wxXCkey=1
oVQ.wxXCkey=3
lWQ.wxXCkey=1
lWQ.wxXCkey=3
aXQ.wxXCkey=1
aXQ.wxXCkey=3
tYQ.wxXCkey=1
tYQ.wxXCkey=3
eZQ.wxXCkey=1
eZQ.wxXCkey=3
b1Q.wxXCkey=1
b1Q.wxXCkey=3
o2Q.wxXCkey=1
o2Q.wxXCkey=3
_(xOQ,cRQ)
}
var oPQ=_v()
_(r,oPQ)
if(_oz(z,108,e,s,gg)){oPQ.wxVkey=1
var cBS=_mz(z,'dialog',['bindconfirm',109,'confirmColor',1,'confirmText',2,'showCancel',3,'showHeaderIcon',4,'title',5],[],e,s,gg)
var hCS=_v()
_(cBS,hCS)
if(_oz(z,115,e,s,gg)){hCS.wxVkey=1
var oDS=_mz(z,'view',['class',116,'style',1],[],e,s,gg)
var cES=_n('view')
var oFS=_v()
_(cES,oFS)
if(_oz(z,118,e,s,gg)){oFS.wxVkey=1
var aHS=_n('label')
_rz(z,aHS,'style',119,e,s,gg)
var tIS=_oz(z,120,e,s,gg)
_(aHS,tIS)
_(oFS,aHS)
}
var lGS=_v()
_(cES,lGS)
if(_oz(z,121,e,s,gg)){lGS.wxVkey=1
var eJS=_n('label')
_rz(z,eJS,'style',122,e,s,gg)
var bKS=_oz(z,123,e,s,gg)
_(eJS,bKS)
_(lGS,eJS)
}
var oLS=_mz(z,'image',['src',124,'style',1],[],e,s,gg)
_(cES,oLS)
oFS.wxXCkey=1
lGS.wxXCkey=1
_(oDS,cES)
_(hCS,oDS)
}
hCS.wxXCkey=1
_(oPQ,cBS)
}
var fQQ=_v()
_(r,fQQ)
if(_oz(z,126,e,s,gg)){fQQ.wxVkey=1
var xMS=_mz(z,'dialog',['opacity',127,'showCancel',1,'showConfirm',2,'theme',3,'title',4],[],e,s,gg)
var oNS=_n('view')
_rz(z,oNS,'style',132,e,s,gg)
var fOS=_n('view')
var cPS=_oz(z,133,e,s,gg)
_(fOS,cPS)
_(oNS,fOS)
var hQS=_n('view')
var oRS=_n('view')
_rz(z,oRS,'style',134,e,s,gg)
var cSS=_oz(z,135,e,s,gg)
_(oRS,cSS)
_(hQS,oRS)
var oTS=_mz(z,'video',['objectFit',136,'src',1,'style',2],[],e,s,gg)
_(hQS,oTS)
_(oNS,hQS)
_(xMS,oNS)
_(fQQ,xMS)
}
var lUS=_n('cus-notify')
_rz(z,lUS,'id',139,e,s,gg)
_(r,lUS)
xOQ.wxXCkey=1
xOQ.wxXCkey=3
oPQ.wxXCkey=1
oPQ.wxXCkey=3
fQQ.wxXCkey=1
fQQ.wxXCkey=3
oNQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/index/index.wxml'] = [$gwx0_XC_17, './verify_mpsdk/index/index.wxml'];else __wxAppCode__['verify_mpsdk/index/index.wxml'] = $gwx0_XC_17( './verify_mpsdk/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/index/index.wxss'] = setCssToHead([".",[1],"fullpageloading{-webkit-filter:blur(",[0,5],");filter:blur(",[0,5],")}\n.",[1],"fix-full-page{-webkit-overflow-scrolling:touch//ios下开启惯性滚动;font-size:",[0,28],";height:100vh;overflow:scroll;width:100%}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n",],undefined,{path:"./verify_mpsdk/index/index.wxss"});
}