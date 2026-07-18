var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/cinemasub/cinema.json'] = {"navigationBarTitleText":"影院","enablePullDownRefresh":true,"usingComponents":{"singleAd":"./components/singleAd/_index","deal-coupon-modal":"../../components/deal-coupon-modal/index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","cinemaCube":"./components/cube/_index","popup-coupon-price":"./components/popupcouponprice/_index","message-modal":"./sub-package/components/message-modal/index","t-captcha":"plugin://wxb302e0fc8ab232b4/t-captcha"}};
		__wxAppCode__['pages/cinemasub/components/bonus-banner/_index.json'] = {"component":true,"usingComponents":{"count-down":"../../../../components/count-down/index"}};
		__wxAppCode__['pages/cinemasub/components/couponsModal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/cinemasub/components/cube/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/components/movie-navigation/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.json'] = {"component":true,"usingComponents":{"count-down":"../../../../components/count-down/index"}};
		__wxAppCode__['pages/cinemasub/components/new-select-bar/_index.json'] = {"component":true,"usingComponents":{"range-slider":"../range-slider/_index"}};
		__wxAppCode__['pages/cinemasub/components/newCouponsModal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/cinemasub/components/popupcouponprice/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/components/range-slider/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/components/select-bar/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/components/singleAd/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/detail.json'] = {"navigationBarTitleText":"影院详情","usingComponents":{}};
		__wxAppCode__['pages/cinemasub/fan-meeting-list.json'] = {"navigationBarTitleText":"明星见面会","usingComponents":{}};
		__wxAppCode__['pages/cinemasub/movie.json'] = {"enablePullDownRefresh":true,"navigationStyle":"custom","usingComponents":{"dialog":"../../components/dialog/_index","sharedialog":"./sub-package/components/likeShare/_index","bonus-banner":"./components/new-bonus-banner/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","selectBar":"./components/new-select-bar/_index","movienavigation":"./components/movie-navigation/_index"}};
		__wxAppCode__['pages/cinemasub/seat.json'] = {"navigationBarTextStyle":"black","navigationBarBackgroundColor":"#F6F6F6","navigationBarTitleText":"选座购票","backgroundColor":"#fff","usingComponents":{"yoda-slider":"../../components/yoda-sdk/component/slider/slider","order-modal":"./sub-package/components/order/modal/index","toast":"../../components/toast/index","dynamicModal":"./sub-package/components/order/dynamicModal/index","t-captcha":"plugin://wxb302e0fc8ab232b4/t-captcha"}};
		__wxAppCode__['pages/cinemasub/sub-package/components/likeShare/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/sub-package/components/message-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/sub-package/components/order/dynamicModal/index.json'] = {"component":true,"usingComponents":{"richTag":"../richTag/index"}};
		__wxAppCode__['pages/cinemasub/sub-package/components/order/modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/cinemasub/sub-package/components/order/richTag/index.json'] = {"component":true,"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/cinemasub/cinema.wxml"]=["./footer.wxml","./tpl/access-limit.wxml","./tpl/deal.wxml",];__WXML_DEP__["./pages/cinemasub/detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/cinemasub/fan-meeting-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/cinemasub/movie.wxml"]=["./footer.wxml","./tpl/access-limit.wxml","./tpl/locate-banner.wxml","./tpl/movie-tag.wxml","./tpl/search/_search-bar.wxml",];__WXML_DEP__["./pages/cinemasub/seat.wxml"]=["./footer.wxml","./pages/cinemasub/tpl/_cash-back-progress.wxml","./pages/cinemasub/tpl/_rain.wxml","./pages/cinemasub/tpl/_share-seat.wxml","./tpl/access-limit.wxml","./tpl/mobile-confirm.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
function gz$gwx28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_1)return __WXML_GLOBAL__.ops_cached.$gwx28_1
__WXML_GLOBAL__.ops_cached.$gwx28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cash-back-progress'])
Z([[7],[3,'showProgress']])
Z([[6],[[7],[3,'progress']],[3,'point']])
Z([a,[3,'point '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'item']],[3,'pos']],[1,20]],[1,'point-left'],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'pos']],[1,80]],[1,'point-right'],[1,'point-mid']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rate']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rate']],[1,100]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'rate']],[1,0]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'rate']],[1,100]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_1);return __WXML_GLOBAL__.ops_cached.$gwx28_1
}
function gz$gwx28_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_2)return __WXML_GLOBAL__.ops_cached.$gwx28_2
__WXML_GLOBAL__.ops_cached.$gwx28_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rain'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_2);return __WXML_GLOBAL__.ops_cached.$gwx28_2
}
function gz$gwx28_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_3)return __WXML_GLOBAL__.ops_cached.$gwx28_3
__WXML_GLOBAL__.ops_cached.$gwx28_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-modal'])
Z([3,'share-invoker'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_3);return __WXML_GLOBAL__.ops_cached.$gwx28_3
}
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={"p_./pages/cinemasub/tpl/_seat-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/cinemasub/seat.wxml']={};
f_['./pages/cinemasub/seat.wxml']['tools'] =f_['./pages/cinemasub/tpl/_seat-tools.wxs'] || nv_require("p_./pages/cinemasub/tpl/_seat-tools.wxs");
f_['./pages/cinemasub/seat.wxml']['tools']();

f_['./pages/cinemasub/tpl/_seat-tools.wxs'] = nv_require("p_./pages/cinemasub/tpl/_seat-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_SHARE_STATUS = ({'nv_SHARE':0,'nv_ORDERED':5,'nv_PAID':10,});function nv_getSubmitButtonText(nv_totalPrice,nv_shareSeat){var nv_result = '';var nv_guestTimerShow = false;if (!nv_shareSeat.nv_role){nv_result = nv_totalPrice === '' ? '请先选座':'¥' + nv_totalPrice.nv_toString() + ' 确认选座'} else if (nv_shareSeat.nv_role){nv_shareSeat.nv_remainTime = nv_shareSeat.nv_remainTime || '';if (nv_shareSeat.nv_role === 'guest'){if (nv_shareSeat.nv_status !== nv_SHARE_STATUS.nv_SHARE){nv_result = '好友已下单，去首页逛逛'} else if (nv_shareSeat.nv_needGuestConfirm){nv_result = nv_shareSeat.nv_guestModify ? '确认修改' + nv_shareSeat.nv_remainTime:'确认选座' + nv_shareSeat.nv_remainTime} else if (nv_shareSeat.nv_guestSeats.nv_length > 0){nv_result = '选座成功，去首页逛逛'} else {nv_result = '请先选座 ' + nv_shareSeat.nv_remainTime}} else if (nv_shareSeat.nv_role === 'host'){nv_result = nv_totalPrice === '' ? '请先选座':'¥' + nv_totalPrice.nv_toString() + ' 确认选座';nv_result = nv_result + ' ' + nv_shareSeat.nv_remainTime}};return(nv_result)};function nv_showGuestShareSelection(nv_shareSeat,nv_selectedData){var nv_result = false;if (nv_shareSeat.nv_role !== 'guest'){nv_result = false} else if (nv_shareSeat.nv_status !== 0){nv_result = false} else if (nv_shareSeat.nv_needGuestConfirm && nv_shareSeat.nv_needConfrimSeats.nv_length > 0){nv_result = true} else if (!nv_shareSeat.nv_needGuestConfirm && nv_shareSeat.nv_guestSeats.nv_length > 0){nv_result = true};return(nv_result)};function nv_filterGuestsSelection(nv_selectedData,nv_guestSeats){var nv_selectionMap = ({});var nv_result = [];for(var nv_i = 0;nv_i < nv_guestSeats.nv_length;nv_i++){var nv_item = nv_guestSeats[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_key = nv_item.nv_sectionId + '' + nv_item.nv_columnId + '' + nv_item.nv_rowId;nv_selectionMap[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = nv_key};for(var nv_j = 0;nv_j < nv_selectedData.nv_length;nv_j++){var nv_it = nv_selectedData[((nt_2=(nv_j),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];var nv_k = nv_it.nv_regionId + '' + nv_it.nv_columnId + '' + nv_it.nv_rowId;if (nv_selectionMap[((nt_3=(nv_k),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))]){nv_result.nv_push(nv_it)}};return(nv_result)};nv_module.nv_exports.nv_getSubmitButtonText = nv_getSubmitButtonText;nv_module.nv_exports.nv_showGuestShareSelection = nv_showGuestShareSelection;nv_module.nv_exports.nv_filterGuestsSelection = nv_filterGuestsSelection;return nv_module.nv_exports;}

var x=['./pages/cinemasub/tpl/_cash-back-progress.wxml','./pages/cinemasub/tpl/_rain.wxml','./pages/cinemasub/tpl/_share-seat.wxml'];d_[x[0]]={}
d_[x[0]]["cash-back-progress"]=function(e,s,r,gg){
var z=gz$gwx28_1()
var b=x[0]+':cash-back-progress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_cash-back-progress.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',3,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,6,cF,fE,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["rain"]=function(e,s,r,gg){
var z=gz$gwx28_2()
var b=x[1]+':rain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_rain.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx28_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["share-modal"]=function(e,s,r,gg){
var z=gz$gwx28_3()
var b=x[2]+':share-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_share-seat.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["share-invoker"]=function(e,s,r,gg){
var z=gz$gwx28_3()
var b=x[2]+':share-invoker'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_share-seat.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx28_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_cash-back-progress.wxml'] = [$gwx28, './pages/cinemasub/tpl/_cash-back-progress.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_cash-back-progress.wxml'] = $gwx28( './pages/cinemasub/tpl/_cash-back-progress.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_rain.wxml'] = [$gwx28, './pages/cinemasub/tpl/_rain.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_rain.wxml'] = $gwx28( './pages/cinemasub/tpl/_rain.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_share-seat.wxml'] = [$gwx28, './pages/cinemasub/tpl/_share-seat.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_share-seat.wxml'] = $gwx28( './pages/cinemasub/tpl/_share-seat.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/scripts/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={base:"transition: opacity .2s ease-out; position: fixed; z-index: 100; left: 0; top: 0; background: rgba(33, 33, 33, 0.7);",init:"opacity: 0;",show:"opacity: 1; bottom: 0; right: 0;",hide:"opacity: 0; bottom: 0; right: 0;"};module.exports=function(a,o){var i={current:[],page:"position: absolute; height: 100%;",overlay:[t.base,t.init].join("")},e=function(t,a){var o=this.data.modal;a.base="transition: transform .2s ease-out; position: fixed; z-index: 200; left: 0; right: 0; overflow: hidden; background: #fff;",a.height=a.height||"80%",a.init="bottom: 0; transform: translate(0, 100%); height: 0;",a.show="bottom: 0; transform: translate(0, 0); height: "+a.height+";",a.hide="bottom: 0; transform: translate(0, 100%); height: "+a.height+";",o[t]=[a.base,a.init].join(""),this.setData({modal:o})},n=function(a,o){var i=this.data.modal;i.current.push(a),i["overlay-"+a]=i.overlay=[t.base,t.show].join(""),i["isShow-"+a]=!0,i[a]=[o.base,o.show].join(""),o.noBottom&&(i["overlay-"+a]=i["overlay-"+a].replace("bottom: 0;","")),this.setData({modal:i})},r=function(a,o){var i=this.data.modal;if(i.current&&i.current.length){i["overlay-"+a]=i.overlay=[t.base,t.hide].join(""),i[a]=[o.base,o.hide].join(""),i["isShow-"+a]=!1,this.setData({modal:i});var e=this;setTimeout((function(){var i=e.data.modal;i.current=i.current.filter((function(t){return t!==a})),i["overlay-"+a]=i.overlay=[t.base,t.init].join(""),i[a]=[o.base,o.init].join(""),e.setData({modal:i})}),200)}},s=function(t,a){~this.data.modal.current.indexOf(t)?r.apply(this,arguments):n.apply(this,arguments)};for(var h in a.onTapModalOverlay=function(){var t=this.data.modal.current.slice(-1)[0];t&&a[t].hide()},o)o.hasOwnProperty(h)&&(a[h]={show:n.bind(a,h,o[h]),hide:r.bind(a,h,o[h]),toggle:s.bind(a,h,o[h])},e.call({data:{modal:i},setData:function(){}},h,o[h]));a.setData({modal:i})}}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/scripts/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/sub-package/components/likeShare/_rgbUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={makeRGB:function(t){return["rgb(",t,")"].join("")},mapPalette:function(t){var n=[];for(var i in t)n.push(this.frmtPobj(i,t[i]));return n.sort((function(t,n){return n.count-t.count})),n},fitPalette:function(t,n){if(t.length>n)return t.slice(0,n);for(var i=t.length-1;i<n-1;i++)t.push(this.frmtPobj("0,0,0",0));return t},frmtPobj:function(t,n){return{name:this.makeRGB(t),count:n}},PALETTESIZE:10,RGBaster:{},canvasId:"",imagePath:"",options:{},retrySum:100,colors:function(t,n,i){var e=this;this.canvasId=n,this.imagePath=t,this.options=i;var a=i.width||150,r=i.height||100,s=wx.createCanvasContext(n);s.drawImage(t,0,0,a,r),s.draw(),setTimeout((function(){var t=e;wx.canvasGetImageData({canvasId:n,x:0,y:0,width:a,height:r/3,success:function(n){t.calculate(n.data,i)},fail:function(t){i.fail&&i.fail(t)}})}),300)},calculate:function(t,n){for(var i=(n=n||{}).exclude||[],e=n.paletteSize||this.PALETTESIZE,a={},r="",s=[],o=0;o<t.length;o+=4)s[0]=t[o],s[1]=t[o+1],s[2]=t[o+2],r=s.join(","),-1===s.indexOf(void 0)&&0!==t[o+3]&&-1===i.indexOf(this.makeRGB(r))&&(a[r]=r in a?a[r]+1:1);if(n.success){var u=this.fitPalette(this.mapPalette(a),e+1);if(u[0].name==u[1].name&&"rgb(0,0,0)"==u[1].name){if(!(this.retrySum--<=0))return void this.colors(this.imagePath,this.canvasId,this.options);u.length=0,u.push(this.frmtPobj("0,0,0",0)),u.push(this.frmtPobj("0,0,0",1))}n.success({dominant:u[0].name,secondary:u[1].name,palette:u.map((function(t){return t.name})).slice(1)})}},invertColor:function(t){var n=t.slice(4,t.length-1).split(",");return"rgb("+(255-n[0])+","+(255-n[1])+","+(255-n[2])+")"},rgbToHex:function(t){for(var n=t.toString().match(/\d+/g),i="#",e=0;e<3;e++)i+=("0"+Number(n[e]).toString(16)).slice(-2);return i},isLight:function(t){var n=t.toString().match(/\d+/g);return.213*n[0]+.715*n[1]+.072*n[2]>127.5}};module.exports.utils=t}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/sub-package/components/likeShare/_rgbUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_cash-back-progress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),e=getApp();module.exports=t.extends({key:"progress",data:{showProgress:!1,progress:{}},fetchActivityInfo:function(t){var o=this;return e.request().get("/showbook/activity/rate.json").query(t).host("api").header({token:e.$user.token,"content-type":"application/json"}).end().then((function(t){var r=t.body.data;if(r){var s=r.activityGradeJson,a=r.exceed,i=r.hitActivityShow,n=r.rate,h=r.shareContent;if(e.showBook.isActivity=!!i,e.showBook.isLimit=!!a,i){for(var p=s,c=0,l=p.length-1;p.length,l>=0;c++,l--)p[c].pos=p[c].rate,p[l].pos=p[l].rate,0!==c&&l!==p.length-1&&(Math.abs(p[c].rate-p[c-1].rate)<25&&(p[c-1].rate<20||p[c-1].rate!==p[c-1].pos)&&(p[c].pos=p[c-1].pos),Math.abs(p[l].rate-p[l+1].rate)<25&&(p[l+1].rate>80||p[l+1].rate!==p[l+1].pos)&&(p[l].pos=p[l+1].pos));o.setData({showProgress:!0,progress:{point:s,rate:n,len:s.length},limit:a,shareImg:h.shareImageUrl,title:h.shareTitle,jumpUrl:h.shareJumpUrl})}}return e.showBook.isActivity})).catch((function(t){throw e.showBook.isActivity=!1,e.showBook.isLimit=!1,t}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_cash-back-progress.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_rain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var n=[],e=!0,a=!1,o=void 0;try{for(var r,h=t[Symbol.iterator]();!(e=(r=h.next()).done)&&(n.push(r.value),!i||n.length!==i);e=!0);}catch(t){a=!0,o=t}finally{try{!e&&h.return&&h.return()}finally{if(a)throw o}}return n}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../../../scripts/tpl");getApp();module.exports=i.extends({key:"rain",NUM:20,DURATION_MIN:4e3,DURATION_MAX:6e3,DELAY:2e3,TIMING_FUNCTION:"linear",main:0,height:0,width:0,photo_with:44,TRANSLATEX:.3,timer:null,HASRAIN:!1,IMG_MAP:{},previousCount:0,data:{points:[],show:!0},queueAnimation:function(t,i){var n=this;if(0!==this.main&&0!==this.height&&0!==this.width&&this.HASRAIN){this.timer&&clearTimeout(this.timer);var e=!1;this.previousCount>t&&(e=!0),this.previousCount=t;var a=this.data.points.map((function(t){return t.animation.option.transition.duration=0,t.animation.translate(0,0).rotate(t.rotate).step(),t.animationData=t.animation.export(),t}));if(this.setData({points:a}),this.IMG_MAP[t]){var o=this.IMG_MAP[t],r=this.data.points.map((function(t){return t.animation.option.transition.duration=1.5*n.getRandomNumberInRange(n.DURATION_MIN,n.DURATION_MAX),t.animation.translate(t.animation.__x,t.animation.__y).rotate(t.rotate).step(),t.animationData=t.animation.export(),t.imgURL=o,t}));this.timer=setTimeout((function(){n.setData({points:r,show:!0})}),e||i?100:this.DELAY)}}},configRainAnimation:function(i,n,e,a){var o=this;return this.DELAY=n,this.IMG_MAP=e,this.HASRAIN=i&&Object.keys(e).length>0&&1===a,this.HASRAIN?this.getPlayAreaHeight().then((function(i){var n=t(i,3),e=n[0],a=n[1],r=n[2];o.main=Number(e),o.height=Number(a),o.width=Number(r),o.photo_with=44*o.width/375;for(var h=[],s=0;s<o.NUM;s++){var u=o.getflooryRandInt(o.width-o.photo_with),m=-o.getflooryRandInt(o.main)-o.photo_with,c=o.getRandomRotate();h.push({left:u,top:m,animation:o.getAnimation(u,m),rotate:c})}o.setData({points:h})})).catch((function(t){return o.page.handleError(t)})):void this.setData({show:!1})},getAnimation:function(t,i){var n=wx.createAnimation({timingFunction:this.TIMING_FUNCTION}),e=this.height-i,a=this.getflooryRandInt(this.width*this.TRANSLATEX);return((a*=Math.random()>.5?1:-1)+t+this.photo_with>this.width||a+t<0)&&(a=-a),n.__x=a,n.__y=e,n},getflooryRandInt:function(t){return Math.floor(Math.random()*t)},getRandomRotate:function(){var t="";return Math.random()>.5&&(t="-"),t+Math.floor(25*Math.random())},getRandomNumberInRange:function(t,i){return Math.random()*(i-t)+t},getPlayAreaHeight:function(){return Promise.all([this.promiseifySelector(".seat-block"),this.promiseifySelector(".main")]).then((function(i){var n=t(i,2),e=n[0];return[n[1].height,e.height,e.width]}))},promiseifySelector:function(t){return new Promise((function(i,n){wx.createSelectorQuery().select(t).boundingClientRect((function(t){var e=t.height,a=t.width;e&&a?i({height:e,width:a}):n(null)})).exec()}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_rain.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_share-seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t){Object.keys(t).forEach((function(s){e[s]=t[s]}))}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(e[a]=s[a])}return e},s=require("../../../scripts/tpl"),a=getApp(),i={SHARE:0,ORDERED:5,PAID:10},n={handleFirstLoad:function(){var e=this;this.page.showShareModal=this.showShareModal.bind(this),this.page.hideShareModal=this.hideShareModal.bind(this),this.page.getSeatShareCard=this.getSeatShareCard.bind(this),this.page.alertCannotShare=this.alertCannotShare.bind(this),this.page.hideShareToast=this.hideShareToast.bind(this),this.setData({canShare:!a.get("forbidShowShare")&&!0,role:"host",host:this.host},(function(){e.refreshChoosingInfo()}))},showShareModal:function(){this.page.stats("view","b_movie_rmitssvm_mv"),a.store.set("seatShareModalCount",1),this.setData({showModal:!0})},hideShareModal:function(){this.page.stats("b_movie_rmitssvm_mc"),this.setData({showModal:!1,modalShowCount:1})},getSeatShareCard:function(){var e=this,t=this.uniqueId,s=this.remainMillis,i=this.sharePath,n=this.page.options,r=n.seqNo,o=n.showId;r=Number(r),o=Number(o);var h=a.getUser(),d=h.userId,u=h.token,c="请你免费看电影，限时15分钟，快去选座吧～";this.data.showModal&&this.hideShareModal();var l=function(){try{var t=a.getPropSafely("page.data.selectedData.length",e,0);e.page.stats("b_movie_ocqpqp9t_mc",{custom:{user_id:e.userId,incite_seat:e.incite_seat,seat_info:t}})}catch(e){}};if(t&&s>0)return l(),{title:c,path:i};this.seqNo=r,this.showId=o,this.userId=d,this.token=u,this.role="host",this.host=d,this.incite_seat=this.host===this.userId?0:1;var f=this.getUniqueIdFromCache(Number(new Date)),m="/pages/cinemasub/seat?seqNo="+r+"&showId="+o+"&host="+d;if(f)this.uniqueId=f.uniqueId,this.chooseSeat({selectedData:this.page.data.selectedData}),this.refreshChoosingInfo();else{var g=Number(new Date),v=this.generateUniqueId(g);this.remainMillis=9e5,this.uniqueId=v.uniqueId;var I=this.page.data.selectedData.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));a.request().post("/seat/share/launch.json").header({token:u}).send({seatLocationVOs:I,seqNo:r,channelId:a.channelId,uniqueId:this.uniqueId}).host("api").ta().end().then((function(t){t.body.success&&(e.saveUniqueId(g),e.refreshChoosingInfo())})).catch((function(t){e.page.reportError(t),t.reported=!0}))}return this.setData({role:"host",host:d}),m=m+"&uniqueId="+this.uniqueId,m="/pages/movie/index?redirect="+encodeURIComponent(m),this.sharePath=m,l(),{title:c,path:m}},onGetNewChoosingInfo:function(e){var s=this,a=e.selectedSeatVOList,n=void 0===a?[]:a,r=e.remainMillis,o=e.shareResult,h=o===i.PAID;if(this.status=o,this.changeAll=this.status===i.ORDERED,this.status===i.PAID)return this.unLoad((function(){s.firstLoad=!0,s.initAfterSeatShare(!0,!0)})),!0;this.remainMillis=r;var d=this.page.data.selectedData;this.selected=n.map((function(e){var s=e.userId,a=e.avatarUrl,i=e.role,n=e.seatLocationVO;return n.seatType=n.seatType||"N",t({userId:s,avatarUrl:a,role:0===i?"host":"guest"},n)}));var u=this.diffDeleted(d,this.selected);return this.page.findSelectedSeats(this.selected,"",!0,u),this.setData({status:this.status,canChangeAll:this.canChangeAll},(function(){s.firstLoad=!1})),h},generateUniqueId:function(e){return{timestamp:e,uniqueId:Number(""+e+Math.floor(1e4*Math.random()))}},getUniqueIdFromCache:function(e){var t=void 0,s=this.seqNo+"-"+this.showId,i=a.store.get("shareSeatCache")||{};return i[s]&&(e-9e5>i[s].timestamp?(delete i[s],a.store.set("shareSeatCache",i)):t=i[s]),t},saveUniqueId:function(e){var t=this.uniqueId,s=this.seqNo,i=this.showId,n=a.store.get("shareSeatCache")||{};n[s+"-"+i]={uniqueId:t,timestamp:e},a.store.set("shareSeatCache",n)},notifySubmitOrder:function(e){var t=this,s=a.getUser().token,n=a.getPropSafely("page.data.selectedData",this,[]).map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));a.request().post("/seat/share/notify/order.json").header({token:s}).send({orderId:e,seatLocationVOs:n,uniqueId:this.uniqueId}).host("api").ta().end().then((function(s){if(s.body.success){t.status=i.ORDERED,t.setData({status:t.status}),clearInterval(t.queryInterval);var n=a.getPropSafely("page.data.selectedData.length",t);t.page.stats("b_movie_xjfqjf3v_mc",{custom:{order_id:e,user_id:t.userId,incite_seat:t.incite_seat,seat_info:n}})}})).catch((function(e){t.page.reportError(e),e.reported=!0}))},handleTimeout:function(){var e=a.page().route,t=this;"pages/cinemasub/seat"===e&&this.role&&(t.page.stats("view","b_movie_vhdwev0f_mv"),t.unLoad((function(){wx.showModal({title:"选座已失效",content:"抱歉，由于下单超时，订单已失效，请重新发起邀请",showCancel:!1,confirmText:"知道了",complete:function(){t.page.stats("b_movie_vhdwev0f_mc"),t.initAfterSeatShare(!0,!0)}})})))},chooseSeat:function(e){var t=this,s=e.selectedData,i=void 0===s?[]:s,n=e.recommend,r=e.cancel,o=e.isDelete,h=i.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));this.requestPick(h).then((function(){n?t.page.stats("b_movie_cz0216rl_mc",{custom:{user_id:t.userId,incite_seat:t.incite_seat}}):t.page.stats(r?"b_movie_ypm6ssag_mc":"b_movie_po33w88t_mc",{custom:{user_id:t.userId,incite_seat:t.incite_seat}}),o&&t.page.stats("b_movie_0v1mfrjw_mc")})).catch((function(e){var s=a.getPropSafely("res.data.error.code",e);if(2001===s)t.handleTimeout();else if(2003===s){var i=a.getPropSafely("res.data.error.message",e,"超出最大购买数量");t.page.toast(i)}else t.page.reportError(e);e.reported=!0}))},beforeChangeSeat:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.seatUserId,e.checked,!1},alertCannotShare:function(){this.page.toast("您已下单，不能再邀请好友选座啦～")}},r={handleFirstLoad:function(){var e=this;this.setData({canShare:!1,role:"guest",host:this.host},(function(){e.refreshChoosingInfo()}))},onGetNewChoosingInfo:function(e){var s=this,a=e.selectedSeatVOList,n=void 0===a?[]:a,r=e.remainMillis,o=e.shareResult;this.status=o,this.remainMillis=r,this.canChange=this.status===i.SHARE;var h=this.selected,d=[];if(this.selected=n.map((function(e){var a=e.userId,i=e.avatarUrl,n=e.role,r=e.seatLocationVO;return r.seatType=r.seatType||"N",a===s.userId&&d.push(t({},e.seatLocationVO)),t({userId:a,avatarUrl:i,role:0===n?"host":"guest"},r)})),this.firstLoad&&d.length>0&&(this.needGuestConfirm=!1),!this.firstLoad&&this.needGuestConfirm){var u=[],c=[],l={};this.selected.forEach((function(e){var t=e.rowId,a=e.columnId,i=e.sectionId;e.userId!==s.userId&&(u.push(e),l[i+"-"+t+"-"+a]=!0)})),this.page.data.selectedData.forEach((function(e){var t=e.rowId,a=e.columnId,i=e.regionId;e.userId!==s.userId||l[i+"-"+t+"-"+a]||(u.push(e),c.push(e))})),d=c,this.selected=u}var f=this.diffDeleted(h,this.selected);this.page.findSelectedSeats(this.selected,"",!0,f),this.setData({guestSeats:d,status:this.status,needGuestConfirm:this.needGuestConfirm,canChange:this.canChange},(function(){s.firstLoad=!1}))},handleTimeout:function(){var e=this;this.role&&(this.page.stats("view","b_movie_6pgxwprw_mv"),this.unLoad((function(){wx.showModal({title:"选座已失效",content:"好友超时未下单，该订单已失效",showCancel:!1,confirmText:"去首页",complete:function(){e.page.stats("b_movie_6pgxwprw_mc"),a.goto("/pages/movie/index")}})})))},changeSeat:function(){var e=this;this.needGuestConfirm=!0;var t=a.getPropSafely("page.data.selectedData",this,[]),s=[];t.forEach((function(t){t.userId===e.userId&&s.push(t)})),this.needConfrimSeats=s,this.setData({needGuestConfirm:!0,needConfrimSeats:s})},chooseSeat:function(e){var t=e.recommend,s=e.cancel,a=e.isDelete;this.changeSeat(),t?this.page.stats("b_movie_cz0216rl_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}}):this.page.stats(s?"b_movie_ypm6ssag_mc":"b_movie_po33w88t_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}}),a&&this.page.stats("b_movie_0v1mfrjw_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}})},confirmSeat:function(e){var t=this,s=e.selectedData,n=void 0===s?[]:s,r=this.userId,o=this.needGuestConfirm,h=this.status,d=this.data.guestSeats;if(h!==i.SHARE)return a.goto("/pages/movie/index"),void this.page.stats("b_movie_6v5m0i55_mc");if(!o&&d.length>0)return a.goto("/pages/movie/index"),void this.page.stats("b_movie_5g71hb3r_mc");if(o){this.subscribeMessage();var u=n.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));this.requestPick(u).then((function(e){var s=e.body,a=s.success,i=s.data;if(a){t.page.toast("选座成功，请等待邀请者支付");var n=i.filter((function(e){return e.userId===r}));t.setData({guestSeats:n,needGuestConfirm:!1,needConfrimSeats:[],guestModify:!0},(function(){t.needGuestConfirm=!1,t.needConfrimSeats=[],t.page.stats("b_movie_xjfqjf3v_mc",{custom:{user_id:t.userId,incite_seat:1,seat_info:n.length}})}))}})).catch((function(e){var s=a.getPropSafely("res.data.error.code",e);if(2001===s)t.handleTimeout();else if(2003===s){var i=a.getPropSafely("res.data.error.message",e,"超出最大购买数量");t.page.toast(i)}else 2002===s?(t.unLoad(),wx.showModal({title:"选座失败",content:"好友已下单",showCancel:!1,confirmText:"去首页",complete:function(){t.remainMillis=0,t.setData({remainTime:""}),a.goto("/pages/movie/index")}})):t.page.reportError(e);e.reported=!0}))}},beforeChangeSeat:function(e){var t=e.seatUserId;return this.status!==i.SHARE||(!t||t!==this.userId)&&!!t},subscribeMessage:function(){var e=this,t=getApp(),s=t.page();if(s&&"pages/cinemasub/seat"===s.route){var a=t.store.get("share-seats-auth")||{};if(!a[this.uniqueId]){var i=["kNcXXzGWquhffWXqHuQJetMgxaPuhK0shQ5m1Id6aTw"];return s.requestSubscribeMessage({tpls:i,biz:s.SM_BIZ_ENUM.ORDER,scene:this.uniqueId,isShowGuide:!0,isShowReOpenGuide:!0,guideText:"允许后将收到购票成功提醒"}).then((function(n){var r=n.type,o=n.success,h=n.value,d=void 0===h?{}:h;o&&"single"===r&&d[i[0]]&&d[i[0]].toString().indexOf("accept")>-1&&(a[e.uniqueId]=!0,t.store.set("share-seats-auth",a,{expires:900}),s.toast("邀请者支付成功后会通知您票务信息～"))})).catch((function(){}))}}}},o={key:"shareSeat",firstLoad:!0,selected:[],sharePath:"",canChangeAll:!1,canChange:!1,userId:"",token:"",status:i.SHARE,role:"",uniqueId:"",seqNo:"",showId:"",hotst:"",remainMillis:void 0,queryInterval:void 0,timeInterval:void 0,needGuestConfirm:!1,needConfrimSeats:[]},h={canChange:!1,canChangeAll:!1,guestSeats:[],modalShowCount:1,showModal:!1,canShare:!1,needGuestConfirm:!1,role:"",host:"",status:i.SHARE,remainTime:"",needConfrimSeats:[],guestModify:!1},d=t({},o,{data:t({},h),unLoad:function(e){var t=this;this.setData({canShare:!1}),clearInterval(this.queryInterval),clearInterval(this.timeInterval),Object.keys(o).forEach((function(e){t[e]=o[e]})),this.setData(h,(function(){e()}))},initAfterSeatShare:function(t,s){var i=this;if(!t)return this.setData({canShare:!1}),void(this.role&&this.unLoad());if(s||this.firstLoad){var o=this.page.options,h=o.seqNo,d=o.host,u=o.uniqueId;if(!s&&u&&d){var c=a.getUser(),l=c.userId,f=c.token;this.seqNo=Number(h),this.host=Number(d),this.uniqueId=Number(u),this.userId=l,this.token=f,this.incite_seat=this.host===this.userId?0:1,this.role=this.host===this.userId?"host":"guest",this.host===this.userId?e(this,n):e(this,r),this.handleFirstLoad();try{this.page.stats("view","b_movie_3ydby5wr_mv",{custom:{incite_seat:this.incite_seat,source:1}})}catch(t){}}else e(this,n),this.page.showShareModal=this.showShareModal.bind(this),this.page.hideShareModal=this.hideShareModal.bind(this),this.page.getSeatShareCard=this.getSeatShareCard.bind(this),this.page.alertCannotShare=this.alertCannotShare.bind(this),this.page.hideShareToast=this.hideShareToast.bind(this),this.setData({canShare:!a.get("forbidShowShare")&&!0,modalShowCount:a.store.get("seatShareModalCount")||0},(function(){i.page.stats("view","b_movie_ocqpqp9t_mv"),i.firstLoad=!1}))}},refreshChoosingInfo:function(){var e=this;this.queryInterval||(this.catchCount=0,this.requestChoosingInfo().then((function(t){t||(e.queryInterval=setInterval(e.requestChoosingInfo.bind(e),2e3),e.intervalTotalTime())})))},requestChoosingInfo:function(){var e=this,t=this.uniqueId,s=this.seqNo,i=this.token||a.getUser().token;return a.request().get("/seat/share/show.json").header({token:i}).query({seqNo:s,uniqueId:t,channelId:a.channelId}).host("api").ta().end().then((function(t){var s=t.body,a=s.success,i=s.data,n=i.shareResult;return n=!a||e.onGetNewChoosingInfo(i),e.catchCount=0,n})).catch((function(n){return 2001===a.getPropSafely("res.data.error.code",n)?e.handleTimeout():e.page.reportError({message:"刷新邀请选座数据失败",login:!!i,query:{seqNo:s,uniqueId:t},error:{message:n.message,stack:n.stack}}),e.firstLoad=!1,n.reported=!0,++e.catchCount>=3&&clearInterval(e.queryInterval),!0}))},intervalTotalTime:function(){var e=this,t=void 0;this.timeInterval=setInterval((function(){if(t){var s=Math.min(e.remainMillis,t-1e3);s<0?e.handleTimeout():(t=s,e.setData({remainTime:e.formatTime(s)}))}else t=e.remainMillis}),1e3)},requestPick:function(e){var t=this.token,s=this.uniqueId;return a.request().post("/seat/share/pick.json").header({token:t}).send({uniqueId:s,channelId:a.channelId,seatLocationVOs:e}).host("api").ta().end()},diffDeleted:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s={};return t.forEach((function(e){var t=e.sectionId+"-"+e.rowId+"-"+e.columnId;s[t]=t})),e.filter((function(e){var t=e.sectionId+"-"+e.rowId+"-"+e.columnId;return!s.hasOwnProperty(t)}))},formatTime:function(e){var t=Math.round(e/1e3),s=t%60;return Math.floor(t/60)+":"+(1===s.toString().length?"0":"")+s},informFriends:function(e,t,s,n){var r=this,o=a.getUser().token;a.request().post("/seat/share/notify/pay.json").header({token:o}).send({orderId:e,uniqueId:t,channelId:a.channelId}).host("api").ta().end().then((function(e){e.body.success&&(r.status=i.PAID,r.setData({status:i.PAID}),r.deleteUniqueIdFromCache(s,n))})).catch((function(e){r.page.reportError(e),e.reported=!0}))},deleteUniqueIdFromCache:function(e,t){var s=e+"-"+t,i=a.store.get("shareSeatCache")||{};i[s]&&(delete i[s],a.store.set("shareSeatCache",i))},getExpireTime:function(){var e=new Date,t=23-e.getHours(),s=59-e.getMinutes();return 59-e.getSeconds()+3600*t+60*s},hideShareToast:function(){var e=this.getExpireTime();a.set("forbidShowShare",!0,{expires:e}),this.setData({canShare:!1})}});module.exports={SHARE_STATUS:i,ShareSeat:s.extends(d)}}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_share-seat.js'});$gwx28_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_0 || [];
function gz$gwx28_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([a,[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'modal']],[3,'current']],[3,'length']],[1,'dontmove'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'callboardInfo']],[[6],[[6],[[7],[3,'cinema']],[3,'callboardInfo']],[3,'desc']]])
Z([[6],[[7],[3,'cinema']],[3,'nm']])
Z([3,'handleCollect'])
Z([3,'cinema-collect'])
Z([[2,'!'],[[7],[3,'isCollect']]])
Z(z[6])
Z([[7],[3,'isCollect']])
Z(z[8])
Z([[2,'>'],[[7],[3,'cubeCount']],[1,0]])
Z([3,'enter-cube-wrapper'])
Z([[6],[[7],[3,'cinema']],[3,'saleInfo']])
Z([[6],[[7],[3,'cinema']],[3,'cinemaId']])
Z([[7],[3,'cubeCount']])
Z(z[12])
Z([3,'saleInfo'])
Z([[6],[[7],[3,'cinema']],[3,'cinemaCouponPackInfo']])
Z(z[13])
Z(z[14])
Z(z[17])
Z([3,'cinemaCouponPackInfo'])
Z([[6],[[7],[3,'cinema']],[3,'vipInfo']])
Z(z[13])
Z(z[14])
Z(z[22])
Z([3,'vipInfo'])
Z([[6],[[7],[3,'cinema']],[3,'couponInfo']])
Z(z[13])
Z(z[14])
Z(z[27])
Z([3,'couponInfo'])
Z([[6],[[7],[3,'cinema']],[3,'fansMeetingInfo']])
Z(z[13])
Z(z[14])
Z(z[32])
Z([3,'meetingInfo'])
Z([[2,'&&'],[[7],[3,'movies']],[[6],[[7],[3,'movies']],[3,'length']]])
Z([[7],[3,'movies']])
Z([3,'id'])
Z([a,[3,'movie-card scroll-view-stats '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'movie-card-start'],[1,'']],z[1][2],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'movie']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'current'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'b_movie_2l1wrx7l_mv'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[3,'{ movie_id: '],z[43],[3,', movieId: '],z[43],[3,', index: '],z[41],[3,', cinemaid: '],z[13],[3,' }']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'preferentialTag']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']]],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']],[3,'url']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'guide']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'guide']],[3,'type']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'guide']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'guide']],[3,'type']],[1,1]]])
Z(z[37])
Z([3,'onTapNavi'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],[[6],[[7],[3,'movie']],[3,'img']],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z(z[51][2])
Z([[2,'&&'],[[7],[3,'dates']],[[6],[[7],[3,'dates']],[3,'length']]])
Z([3,'onScrollView'])
Z([3,'tab-container one-px-border-both'])
Z([[7],[3,'dateScrollLeft']])
Z([3,'true'])
Z(z[57])
Z([[7],[3,'dates']])
Z([3,'index'])
Z([3,'dayChangeHandler'])
Z([a,[3,'tab-item scroll-view-stats '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'day']],[[7],[3,'day']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'day']])
Z(z[41])
Z([3,'b_movie_x03cdfcr_mc'])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'show_date',[[6],[[7],[3,'item']],[3,'day']]]]])
Z([3,'b_movie_x03cdfcr_mv'])
Z([3,'position: relative'])
Z(z[46])
Z(z[45])
Z([[6],[[7],[3,'preInfo']],[3,'length']])
Z([[7],[3,'couponData']])
Z([[7],[3,'vipInfo']])
Z(z[60])
Z([[2,'&&'],[[7],[3,'vipInfo']],[[6],[[7],[3,'vipInfo']],[3,'length']]])
Z([[7],[3,'cityCardInfo']])
Z(z[60])
Z([[2,'&&'],[[7],[3,'cityCardInfo']],[[6],[[7],[3,'cityCardInfo']],[3,'length']]])
Z([3,'1115'])
Z([3,'showBuy'])
Z([3,'1118'])
Z([[2,'||'],[[6],[[7],[3,'cinema']],[3,'cinemaId']],[1,'']])
Z([3,'ad-card'])
Z([3,'singleAd'])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'id']],[1,'']])
Z([[6],[[7],[3,'plist']],[3,'length']])
Z(z[86])
Z([3,'collectFormId'])
Z(z[60])
Z([[7],[3,'plist']])
Z([3,'seqNo'])
Z([3,'onTapNavigator'])
Z([[6],[[7],[3,'item']],[3,'seqNo']])
Z([[6],[[7],[3,'item']],[3,'forbiddenTip']])
Z([[6],[[7],[3,'item']],[3,'ticketStatus']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'enterShowSeat']],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/cinemasub/seat?showId\x3d'],[[6],[[7],[3,'item']],[3,'showId']]],[1,'\x26seqNo\x3d']],[[6],[[7],[3,'item']],[3,'seqNo']]],[[2,'?:'],[[7],[3,'sourceOrderId']],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'\x26sourceOrderId\x3d'],[[7],[3,'sourceOrderId']]],[1,'\x26source\x3d']],[[7],[3,'source']]],[1,'\x26seatCount\x3d']],[[7],[3,'seatCount']]],[1,'']]],[1,'']])
Z([3,'none'])
Z([a,[3,'show scroll-view-stats '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'nextDay']],[1,'show-has-tip'],[1,'']],z[1][2],[[2,'?:'],[[6],[[7],[3,'item']],[3,'preShowTag']],[1,'has-pre-show'],[1,'']]])
Z([a,[3,'{ type: '],z[95],z[44][7],z[13],[3,', custom:{ seq_number:'],z[93],[3,' } }']])
Z([3,'b_movie_click_b_C6SWw_mv'])
Z(z[93])
Z([3,'display: flex'])
Z([[6],[[7],[3,'item']],[3,'nextDay']])
Z([3,'maoyan-price-wrapper flex flex-column flex-bottom'])
Z([3,'maoyan-price'])
Z([[6],[[7],[3,'item']],[3,'sellPriceContent']])
Z([3,'item.sellPrSuffix'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'vipDisPrice']],[[6],[[7],[3,'item']],[3,'vipPriceName']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'priceContentDetail']],[[6],[[6],[[7],[3,'item']],[3,'priceContentDetail']],[3,'reduceMoneyContent']]])
Z([[2,'||'],[[6],[[7],[3,'cinema']],[3,'cinemaId']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'priceContentDetail']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'theatreSaleTimeTag']]])
Z([3,'show-buy'])
Z([[2,'||'],[[2,'||'],[[2,'<='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,3]],[[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,5]]],[[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,7]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'packShowTag']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,3]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'ticketStatusContent']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,7]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,5]])
Z([[7],[3,'showBuy']])
Z([[6],[[7],[3,'item']],[3,'theatreSaleTimeTag']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]]],[[6],[[7],[3,'item']],[3,'preShowTag']]],[[6],[[7],[3,'item']],[3,'showTag']]])
Z([3,'bottom-tags'])
Z([3,'hideBubblesContent'])
Z([3,'fold-tag'])
Z(z[41])
Z(z[97])
Z(z[57])
Z(z[46])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']]],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']],[3,'url']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'bubblesContent']]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'showBubbles']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']]],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'picImg']],[3,'url']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'bubblesContent']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[1,0]],[3,'showBubbles']]])
Z(z[135])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'preShowTag']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'showTag']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'length']]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'cinema']],[3,'sell']],[[6],[[7],[3,'movie']],[3,'id']]],[[2,'!'],[[6],[[7],[3,'plist']],[3,'length']]]])
Z([[2,'>'],[[6],[[7],[3,'dates']],[3,'length']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'cinemaId']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'cinema']],[3,'sell']]],[[2,'!'],[[6],[[7],[3,'movies']],[3,'length']]]]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'clickAllType',[[7],[3,'clickAllType']]],[[8],'dealList',[[7],[3,'dealList']]]],[[8],'divideDealList',[[7],[3,'divideDealList']]]],[[8],'showingAllDealList',[[7],[3,'showingAllDealList']]]],[[8],'activity',[[7],[3,'activity']]]],[[8],'cinemaId',[[6],[[7],[3,'cinema']],[3,'cinemaId']]]],[[10],[[7],[3,'bid']]]],[[8],'notDisplayTag',[1,true]]],[[8],'refer_page',[1,'pages/cinema/cinema']]],[[8],'showCinemaBanner',[1,true]]])
Z([3,'deal-list'])
Z([[6],[[7],[3,'modal']],[3,'activityListModal']])
Z([3,'doNothing'])
Z([3,'activity-list-modal flex flex-column flex-between'])
Z(z[144])
Z([[7],[3,'preInfo']])
Z(z[60])
Z([3,'showActDetail'])
Z([a,[3,'pre-info-item flex '],[[2,'?:'],[[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'preInfo']],[3,'length']],[1,1]]],[1,'one-px-border-bottom'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'preInfoUrl']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'header']]]])
Z([[6],[[7],[3,'modal']],[3,'activityDetailModal']])
Z(z[110])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
Z([[7],[3,'showDealCouponModal']])
Z([3,'b_movie_6trhbpoj_mv'])
Z([3,'b_movie_b5n2x7fq_mc'])
Z([3,'b_movie_a96g4k4s_mc'])
Z([3,'onDealCouponDataUpdate'])
Z([3,'onDealCouponModalHide'])
Z([3,'pages/cinemasub/cinema'])
Z(z[13])
Z([3,'b_movie_a96g4k4s_mv'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_0=true;
var x=['./pages/cinemasub/cinema.wxml','../../tpl/deal.wxml','../../tpl/access-limit.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_0_1()
var fE=e_[x[0]].i
var cF=e_[x[0]].j
_ai(fE,x[1],e_,x[0],1,1)
_ai(fE,x[2],e_,x[0],1,36)
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',1,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,2,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,3,e,s,gg)){aL.wxVkey=1
var oX=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,6,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,7,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,8,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(oX,e2)
if(_oz(z,9,e,s,gg)){e2.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
_(aL,oX)
}
var tM=_v()
_(oJ,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',11,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,12,e,s,gg)){o4.wxVkey=1
var h9=_mz(z,'cinemaCube',['cinemaId',13,'cubeCount',1,'cubeInfo',2,'type',3],[],e,s,gg)
_(o4,h9)
}
var x5=_v()
_(b3,x5)
if(_oz(z,17,e,s,gg)){x5.wxVkey=1
var o0=_mz(z,'cinemaCube',['cinemaId',18,'cubeCount',1,'cubeInfo',2,'type',3],[],e,s,gg)
_(x5,o0)
}
var o6=_v()
_(b3,o6)
if(_oz(z,22,e,s,gg)){o6.wxVkey=1
var cAB=_mz(z,'cinemaCube',['cinemaId',23,'cubeCount',1,'cubeInfo',2,'type',3],[],e,s,gg)
_(o6,cAB)
}
var f7=_v()
_(b3,f7)
if(_oz(z,27,e,s,gg)){f7.wxVkey=1
var oBB=_mz(z,'cinemaCube',['cinemaId',28,'cubeCount',1,'cubeInfo',2,'type',3],[],e,s,gg)
_(f7,oBB)
}
var c8=_v()
_(b3,c8)
if(_oz(z,32,e,s,gg)){c8.wxVkey=1
var lCB=_mz(z,'cinemaCube',['cinemaId',33,'cubeCount',1,'cubeInfo',2,'type',3],[],e,s,gg)
_(c8,lCB)
}
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
x5.wxXCkey=3
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
_(tM,b3)
}
var eN=_v()
_(oJ,eN)
if(_oz(z,37,e,s,gg)){eN.wxVkey=1
var aDB=_v()
_(eN,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_mz(z,'view',['data-view_list',-1,'class',40,'data-index',1,'data-view_bid',2,'data-view_key',3,'data-view_lab',4],[],bGB,eFB,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,45,bGB,eFB,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,46,bGB,eFB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,47,bGB,eFB,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(oJB,oNB)
if(_oz(z,48,bGB,eFB,gg)){oNB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
_(oHB,oJB)
return oHB
}
aDB.wxXCkey=2
_2z(z,38,tEB,e,s,gg,aDB,'item','index','id')
}
var bO=_v()
_(oJ,bO)
if(_oz(z,49,e,s,gg)){bO.wxVkey=1
}
var cOB=_mz(z,'navigator',['catchtap',50,'data-url',1],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,52,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(oJ,cOB)
var oP=_v()
_(oJ,oP)
if(_oz(z,53,e,s,gg)){oP.wxVkey=1
var lQB=_mz(z,'scroll-view',['bindscroll',54,'class',1,'scrollLeft',2,'scrollWithAnimation',3,'scrollX',4],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_mz(z,'view',['bindtap',61,'class',1,'data-date',2,'data-index',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'style',7],[],bUB,eTB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,69,bUB,eTB,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,70,bUB,eTB,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,59,tSB,e,s,gg,aRB,'item','index','index')
_(oP,lQB)
}
var xQ=_v()
_(oJ,xQ)
if(_oz(z,71,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oJ,oR)
if(_oz(z,72,e,s,gg)){oR.wxVkey=1
}
var h1B=_v()
_(oJ,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,75,o4B,c3B,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
return l5B
}
h1B.wxXCkey=2
_2z(z,73,o2B,e,s,gg,h1B,'item','index','index')
var e8B=_v()
_(oJ,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
if(_oz(z,78,xAC,o0B,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
return oBC
}
e8B.wxXCkey=2
_2z(z,76,b9B,e,s,gg,e8B,'item','index','index')
var hEC=_mz(z,'singleAd',['bannerId',79,'bind:showBuy',1,'buyId',2,'cinemaId',3,'class',4,'id',5,'movieId',6,'plistLen',7],[],e,s,gg)
_(oJ,hEC)
var fS=_v()
_(oJ,fS)
if(_oz(z,87,e,s,gg)){fS.wxVkey=1
var oFC=_mz(z,'form',['reportSubmit',-1,'bindsubmit',88],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
var oHC=function(aJC,lIC,tKC,gg){
var bMC=_mz(z,'navigator',['catchtap',92,'data-seqNo',1,'data-tip',2,'data-type',3,'data-url',4,'hoverClass',5],[],aJC,lIC,gg)
var oNC=_mz(z,'view',['class',98,'data-val_lab',1,'data-view_bid',2,'data-view_key',3],[],aJC,lIC,gg)
var oPC=_n('div')
_rz(z,oPC,'style',102,aJC,lIC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,103,aJC,lIC,gg)){fQC.wxVkey=1
}
var hSC=_n('view')
_rz(z,hSC,'class',104,aJC,lIC,gg)
var oVC=_n('view')
_rz(z,oVC,'class',105,aJC,lIC,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,106,aJC,lIC,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,107,aJC,lIC,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
_(hSC,oVC)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,108,aJC,lIC,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,109,aJC,lIC,gg)){cUC.wxVkey=1
var tYC=_mz(z,'popup-coupon-price',['cinemaId',110,'movieId',1,'priceData',2],[],aJC,lIC,gg)
_(cUC,tYC)
}
oTC.wxXCkey=1
cUC.wxXCkey=1
cUC.wxXCkey=3
_(oPC,hSC)
var cRC=_v()
_(oPC,cRC)
if(_oz(z,113,aJC,lIC,gg)){cRC.wxVkey=1
var eZC=_n('view')
_rz(z,eZC,'class',114,aJC,lIC,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,115,aJC,lIC,gg)){b1C.wxVkey=1
var o2C=_v()
_(b1C,o2C)
if(_oz(z,116,aJC,lIC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,117,aJC,lIC,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,118,aJC,lIC,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(b1C,f5C)
if(_oz(z,119,aJC,lIC,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(b1C,c6C)
if(_oz(z,120,aJC,lIC,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(b1C,h7C)
if(_oz(z,121,aJC,lIC,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(b1C,o8C)
if(_oz(z,122,aJC,lIC,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(b1C,c9C)
if(_oz(z,123,aJC,lIC,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(b1C,o0C)
if(_oz(z,124,aJC,lIC,gg)){o0C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
o0C.wxXCkey=1
}
else{b1C.wxVkey=2
}
b1C.wxXCkey=1
_(cRC,eZC)
}
else if(_oz(z,125,aJC,lIC,gg)){cRC.wxVkey=2
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,126,aJC,lIC,gg)){xOC.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',127,aJC,lIC,gg)
var eDD=_mz(z,'navigator',['catchtap',128,'class',1,'data-index',2,'hoverClass',3,'hoverStopPropagation',4],[],aJC,lIC,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,133,aJC,lIC,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,134,aJC,lIC,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(eDD,xGD)
if(_oz(z,135,aJC,lIC,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(eDD,oHD)
if(_oz(z,136,aJC,lIC,gg)){oHD.wxVkey=1
}
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
oHD.wxXCkey=1
_(lAD,eDD)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,137,aJC,lIC,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,138,aJC,lIC,gg)){tCD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
_(xOC,lAD)
}
xOC.wxXCkey=1
_(bMC,oNC)
_(tKC,bMC)
return tKC
}
cGC.wxXCkey=4
_2z(z,90,oHC,e,s,gg,cGC,'item','index','seqNo')
_(fS,oFC)
}
var cT=_v()
_(oJ,cT)
if(_oz(z,139,e,s,gg)){cT.wxVkey=1
var fID=_v()
_(cT,fID)
if(_oz(z,140,e,s,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
}
var hU=_v()
_(oJ,hU)
if(_oz(z,141,e,s,gg)){hU.wxVkey=1
}
var cJD=_v()
_(oJ,cJD)
var hKD=_oz(z,143,e,s,gg)
var oLD=_gd(x[0],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,142,e,s,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[0],1,15072)
var oV=_v()
_(oJ,oV)
if(_oz(z,144,e,s,gg)){oV.wxVkey=1
var oND=_mz(z,'view',['catchtouchmove',145,'class',1,'style',2],[],e,s,gg)
var lOD=_v()
_(oND,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_mz(z,'view',['bindtap',150,'class',1,'data-url',2],[],eRD,tQD,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,153,eRD,tQD,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
_(bSD,xUD)
return bSD
}
lOD.wxXCkey=2
_2z(z,148,aPD,e,s,gg,lOD,'item','index','index')
_(oV,oND)
}
var cW=_v()
_(oJ,cW)
if(_oz(z,154,e,s,gg)){cW.wxVkey=1
}
var fWD=_n('message-modal')
_rz(z,fWD,'cinemaId',155,e,s,gg)
_(oJ,fWD)
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
fS.wxXCkey=3
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(hG,oJ)
}
var cXD=_v()
_(r,cXD)
var hYD=_oz(z,157,e,s,gg)
var oZD=_gd(x[0],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,156,e,s,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[0],1,17085)
var oH=_v()
_(r,oH)
if(_oz(z,158,e,s,gg)){oH.wxVkey=1
var o2D=_mz(z,'deal-coupon-modal',['bidMv',159,'bidSuccess',1,'bidToUse',2,'bind:dealCouponDataUpdate',3,'bind:dealCouponModalHide',4,'cid',5,'cinemaId',6,'couponItemMv',7],[],e,s,gg)
_(oH,o2D)
}
var cI=_v()
_(r,cI)
if(_oz(z,167,e,s,gg)){cI.wxVkey=1
var l3D=_mz(z,'yoda-slider',['bind:sliderEvent',168,'id',1,'title',2],[],e,s,gg)
_(cI,l3D)
}
_ic(x[3],e_,x[0],e,s,r,gg);
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
fE.pop()
fE.pop()
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/cinema.wxml'] = [$gwx28_XC_0, './pages/cinemasub/cinema.wxml'];else __wxAppCode__['pages/cinemasub/cinema.wxml'] = $gwx28_XC_0( './pages/cinemasub/cinema.wxml' );
	;__wxRoute = "pages/cinemasub/cinema";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/cinema.js";define("pages/cinemasub/cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],a=!0,o=!1,n=void 0;try{for(var s,c=e[Symbol.iterator]();!(a=(s=c.next()).done)&&(i.push(s.value),!t||i.length!==t);a=!0);}catch(e){o=!0,n=e}finally{try{!a&&c.return&&c.return()}finally{if(o)throw n}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=getApp(),o=a.require("scripts/date2"),n=a.require("vendors/finger"),s=require("./scripts/modal"),c=require("../../tpl/access-limit"),r=require("../cinema/_cinema-item").formatCinemas,d=require("../../tpl/deal.js"),l=a.version.split("wallet-v")[1],m={val_cid:"c_mini_cinema_schedule",data:{movie:{},movies:[],cinema:{},vipInfo:void 0,cityCardInfo:[],dates:[],show:{},plist:[],scrollLeft:0,animation:!1,dealList:[],preInfo:[],preDetail:{},showPage:!1,recommendNumMap:{1:"单人",2:"双人",3:"三人"},logined:!0,showBuy:!1,bannerImg:"",bid:{dealClickBid:"b_a605z3gu",dealListTopingClickBid:"b_dq1utycd",buyBtnClickBid:"b_lpafj9nw",pictureClickBid:"b_l5q1qwd7",drawerClickBid:"b_e64owniy",copyWrittingClickBid:"b_yxelsqzg"},showingAllDealList:!0,cubeCount:0,clickAllType:{1:"single",2:"double",3:"more",4:"other"},isCollect:!1},nextPageNum:1,onLoad:function(e){var t=this;this.setData({needLogin:!0,isLogin:!(!a.$user||!a.$user.token)}),this.options=e;var i=this;this.movieId=+e.movieId,this.cinemaId=+e.cinemaId,m.val_cid="c_mini_cinema_schedule",m.val_val={cinemaid:this.cinemaId,movie_id:e.movieId?e.movieId:0},this.val_val=m.val_val,this.data.day=e.day,this.accessLimit=new c({page:this}),this.deal=new d({page:this}),this.accessLimit.onConfirm=this.onShow.bind(this),a.$user&&a.$user.token||this.setData({logined:!1}),a.systemInfo().then((function(o){t.baseSize=a.$systemInfo.windowWidth/375*(375===a.$systemInfo.windowWidth?100:99),t.finger=new n({pressMove:function(e){i.setData({scrollLeft:Math.floor(i.data.scrollLeft+e.deltaX),animation:!1}),this.timeStamp&&(this.speed=e.deltaX/(e.timeStamp-this.timeStamp)),this.timeStamp=e.timeStamp},touchEnd:function(e){this.speed=this.speed||0;var t=parseInt((-1*(i.data.scrollLeft+60*this.speed)+i.baseSize/2)/i.baseSize,10);this.speed=0,i.movieChange(t)}}),s(t,{activityListModal:{height:"auto"},activityDetailModal:{height:"auto"}}),e.sourceOrderId&&t.setData({sourceOrderId:e.sourceOrderId,source:e.source,seatCount:e.seatCount}),t.loading(!0)})).catch((function(e){t.reportError(e)})),this.options.sourceOrderId||this.getDealList()},onShow:function(){this.getCinema(),this.getShows(),this.getCouponData(),this.getAds(),this.getDealList()},onPullDownRefresh:function(){this.onShow()},showMap:function(){wx.openLocation({latitude:this.data.cinema.lat,longitude:this.data.cinema.lng,name:this.data.cinema.nm,address:this.data.cinema.addr})},showActivityCell:function(){if(this.data.preInfo.length>1)this.activityListModal.show();else{var e=this.data.preInfo[0].preInfoUrl;this.getPreInfoDetail(e)}this.stats("b_movie_rqk29xvg_mc",{cinemaid:this.cinemaId})},hideActivityListModal:function(){this.activityListModal.hide()},toCouponCenter:function(t){var i=t.currentTarget.dataset,o=i.url,n=i.type;this.setTag("movie",e({},m.val_cid,{bid:"b_movie_pva275na_mc",label:+n})),this.stats("b_movie_pva275na_mc",{custom:{label:+n}}),o=encodeURIComponent(o),a.goto("/pages/webview/webview?url="+o)},hideActivityDetailModal:function(){this.activityDetailModal.hide()},hideBubblesContent:function(e){var t=this.data.plist.map((function(t,i){return i===e.currentTarget.dataset.index?t.labelResource[0].showBubbles=!t.labelResource[0].showBubbles:t.labelResource&&t.labelResource.length>0&&t.labelResource[0].picImg&&(t.labelResource[0].showBubbles=!1),t}));this.setData({plist:t}),this.stats("b_movie_psdxomen_mc")},tapMovie:function(e){var t=parseInt(-1*this.data.scrollLeft/this.baseSize+.5,10),i=parseInt((e.detail.x+60)/a.$systemInfo.windowWidth*375/100,10)-2,o=this.data,n=o.movies,s=o.cinema;if(0===i&&this.data.movie)a.goto("/pages/movie/movie?movieId="+this.data.movie.id+"&preImg="+this.data.movie.img+"&preName="+this.data.movie.nm);else if(this.setData({dateScrollLeft:0}),0!==i){var c=t+i;this.stats("b_movie_2l1wrx7l_mc",{cinemaid:s&&s.cinemaId,movie_id:n[c]&&n[c].id,movieId:n[c]&&n[c].id,index:c}),this.movieChange(t+i)}},caculateSrollLeft:function(e,t){var i=a.rpx2px(-250);try{t.forEach((function(t,o){if(o<e){var n=t.text,s=t.labelResource,c=t.isPredate;if(i+=n.indexOf("周")>-1||n.indexOf("天")>-1?a.rpx2px(200):a.rpx2px(140),s&&s[0]&&s[0].picImg){var r=s[0].picImg.width||174;i+=a.rpx2px(r/3*2)}else c&&(i+=a.rpx2px(50))}}))}catch(e){}return i},movieChange:function(e){var t=this;e<0&&(e=0),e>this.data.movies.length-1&&(e=this.data.movies.length-1);var i=this.data.movies[e];if(i&&i.guide&&this.movieId!==i.id&&this.stats("b_movie_so8nuios_mc",{movie_id:i.id,index:e,movieId:i.id,custom:{activity_name:i.guide.url?0:1}}),void 0!==i){this.movieId=i.id;var a=i.shows[0].showDate,o=i.shows[0];try{o.preInfo&&this.stats("view","b_movie_rqk29xvg_mv",{cinemaid:this.cinemaId,movie_id:i.id}),o.plist.forEach((function(e){e.labelResource&&e.labelResource[0].picImg&&t.stats("view","b_movie_psdxomen_mv",{type:e.labelResource[0].bubblesContent?"description":"none"})}))}catch(e){}this.setData({scrollLeft:-1*this.baseSize*e,animation:!0,movie:i,preInfo:o.preInfo||[],dates:this.formatDates(i.shows),plist:this.formatPlist(o.plist,i.dur,a),day:a},(function(){t.viewReport()}))}},getCinema:function(){var e=this,t=a.$user,i=a.$location,o={cinemaId:this.cinemaId,channelId:a.channelId,userid:a.$user.userId};i.city&&(o.ci=i.city.id),a.request().get("/mmcs/cinema/v1/cinema.json").query(o).header("token",t.token).host("api").decrawler().then((function(t){if(e.loading(!1),200===t.statusCode&&t.body.success){var i=t.body.data,a=0;if(i.sc=i.s.toFixed(1),i.saleInfo&&(a++,e.stats("view","b_wg7uov9b",{cinemaid:i.cinemaId})),i.fansMeetingInfo&&(a++,e.stats("view","view_b_2yX3G")),i.cinemaCouponPackInfo&&(a++,e.stats("view","b_movie_gg1l2u3m_mv")),i.vipInfo){a++;var o="";i.vipInfo&&-1!==i.vipInfo.desc.indexOf("开卡")?o=0:i.vipInfo&&-1!==i.vipInfo.desc.indexOf("续费")&&(o=1),e.stats("view","view_b_Ip9LY",{cinemaid:i.cinemaId,cardstatus:o})}i.couponInfo&&(a++,e.stats("view","view_b_mFN5A",{custom:{label:i.couponInfo.superScript?1:0}})),e.setData({cinema:i,cubeCount:a,isCollect:1===i.follow}),e.data.cinema.sell||e.getRecommendcinema(),wx.setNavigationBarTitle({title:t.body.data.nm})}})).catch((function(t){e.loading(!1)}))},getRecommendcinema:function(){var e=this,t=a.$user,i=a.$location;a.request().get("/mmcs/cinema/v1/recommend/cinemas.json").query({cityId:i.city?i.city.id:1,channelId:a.channelId,cinemaId:this.cinemaId}).header({token:t.token}).host("api").ta().end().then((function(t){200===t.statusCode&&t.body.success&&e.setData({cinemas:r(t.body.data.cinemas),showPage:!0})})).catch((function(t){e.reportError(t)}))},getShows:function(){var e=this,t=a.$location,n=a.$user,s=!1;a.request().get("/mmcs/show/v2/cinema/shows.json").query({cinemaId:this.cinemaId,ci:t.city?t.city.id:1,uuid:a.$uuidV2,channelId:a.channelId,userid:a.$user.userId}).header({token:n.token}).host("api").decrawler().then((function(t){var n=t.body,c=n.success,r=n.data;if(n.errMsg,e.loading(!1),wx.stopPullDownRefresh(),c&&r){var d=r.movies,l=d[0],m=0,u=new o(Date.now()).toString("yyyy-MM-dd"),h=[];d.forEach((function(t,i){if(t.img=a.img(t.img,180,250),t.shows[0].showDate>u&&(t.shows=[{hasShow:!1,plist:[],showDate:u,preferential:0}].concat(t.shows)),t.id===e.movieId&&(s=!0,l=t,m=i),t.hasScore=0!==parseFloat(t.sc),i<10){var o={service_type:19,cinema_name:e.data.cinema.nm,movie_name:t.nm,is_on_sale:!0};h.push(o)}t.guide&&(t.guide.url&&(t.guide.url=a.img(t.guide.url,200,200)),e.stats("view","b_movie_so8nuios_mv",{movie_id:t.id,index:i,movieId:t.id,custom:{activity_name:t.guide.url?0:1}}))}));var f=void 0,v=void 0,p=void 0,g=void 0;if(!s&&e.movieId&&0!==e.movieId&&e.toast("该影片在当前影院没有场次，看看其他影片吧~"),l){f=l.shows[0].showDate,v=i(l.shows,1)[0],l.shows.forEach((function(t,i){t.showDate===e.data.day&&(v=t,f=e.data.day,p=i)}));try{v.preInfo&&e.stats("view","b_movie_rqk29xvg_mv",{cinemaid:e.cinemaId,movie_id:l.id}),v.plist.forEach((function(t){t.labelResource&&t.labelResource[0].picImg&&e.stats("view","b_movie_psdxomen_mv",{type:t.labelResource[0].bubblesContent?"description":"none"})}))}catch(e){}g=v.preInfo||[],l.guide&&e.stats("b_movie_so8nuios_mc",{movie_id:l.id,index:0,movieId:l.id,custom:{activity_name:l.guide.url?0:1}})}e.setData({movies:t.body.data.movies,movie:l||{},vipInfo:t.body.data.vipInfo&&t.body.data.vipInfo.map((function(t){var i=decodeURIComponent(t.url).split("?"),a=i[0].split("/")[i[0].split("/").length-1];return t.url="/pages/membercard/new-card?crystalCardId="+a+"&cinemaId="+e.cinemaId+"&fromShow=1&originType=4",t})),cityCardInfo:t.body.data.cityCardInfo&&t.body.data.cityCardInfo.map((function(t){var o=decodeURIComponent(t.url).split("?"),n=o[0].split("/")[o[0].split("/").length-1];t.superVipUrl="/pages/membercard/new-card?crystalCardId="+n+"&cinemaId="+e.cinemaId+"&fromShow=1&originType=4","wallet"===a.appName&&(t.url=encodeURIComponent(t.url)),t.title&&(t.title=t.title.split(/[{|}]/));var s=/cityCardId%3D(\d+)%26/.exec(t.url);if(s&&s.length>1){var c=i(s,2);t.cityCardId=c[1]}return t})),scrollLeft:-1*e.baseSize*m,animation:!0,dates:l&&e.formatDates(l.shows)||[],preInfo:g||[],plist:l&&e.formatPlist(v.plist,l.dur,f)||[],show:v||{},day:f||"",dateScrollLeft:l&&e.caculateSrollLeft(p,e.formatDates(l.shows)),showPage:!0},(function(){if(e.setData({scopeDataList:h}),e.data.vipInfo&&e.data.vipInfo.length){var t=e.data.cinema&&e.data.cinema.vipInfo||{},i=t.superScript,a=t.desc;e.stats("view","view_b_vujOG",{cinemaid:e.cinemaId,custom:{cardstatus:a&&a.indexOf("续费")>-1?1:0,is_card_sales:i?1:0}})}e.viewReport()}))}else e.toast("网络开小差了，请稍后重试~")})).catch((function(t){if(e.loading(!1),t.isCrawlerCancel)e.reportError(t);else if(e.data.movies&&0!==e.data.movies.length)e.handleError(t);else{var i=c.getAttachFromError(t);if(i)return e.accessLimit.render(i),void e.accessLimit.show();e.handleError(t,"page")}}))},getAds:function(){this.singleAd=this.selectComponent("#singleAd"),a.getPropSafely("singleAd.data.ad",this,0)?this.singleAd.onShow("b_cy70t5em",this.singleAd.data.ad,this.singleAd.data.bannerId):a.getPropSafely("singleAd.data.buy",this,0)&&this.singleAd.onShow("b_cy70t5em",this.singleAd.data.buy,this.singleAd.data.buyId)},getCouponData:function(){var e=this,t=a.$location;a.$user.token&&a.request().get("/divine/activity/cell.json").header({token:a.$user.token}).query({channelId:a.channelId,ci:t.city?t.city.id:1,cinemaId:this.cinemaId,version_name:l,clientType:9}).host("coupon").ta().end().then((function(t){var i=t.body,a=i.data;i.success&&a&&(e.stats("view","b_movie_pva275na_mv",{cinemaid:e.cinemaId,custom:{label:+a.promotionType}}),e.setData({couponData:a}))})).catch((function(t){e.reportError(t)}))},dayChangeHandler:function(e){var t=this,i=e.currentTarget.dataset,a=i.date,o=i.index,n=this.data.dates;this.data.movie.shows.forEach((function(e){if(e.showDate===a){try{e.plist.forEach((function(e){e.labelResource&&e.labelResource[0].picImg&&t.stats("view","b_movie_psdxomen_mv",{type:e.labelResource[0].bubblesContent?"description":"none"})}))}catch(e){}t.setData({day:e.showDate,show:e,dateScrollLeft:t.caculateSrollLeft(o,n),preInfo:e.preInfo||[],plist:t.formatPlist(e.plist,t.data.movie.dur,e.showDate)},(function(){t.viewReport()}))}})),this.getAds()},formatDates:function(e){return e.map((function(e){var t={day:e.showDate,preferential:e.preferential,text:new o(e.showDate).toString("EM月d日"),preferentialTag:e.preferentialTag};return e.labelResource&&(t.labelResource=e.labelResource),t}))},formatPlist:function(e,t,i){return e.map((function(e){var a=e.tm.split(":"),o=+a[1]+ +t,n=+a[0]+parseInt(o/60,10);return(o%=60)<10&&(o="0"+o),(n%=24)<10&&(n="0"+n),e.etm=n+":"+o,e.nextDay=i!==e.dt,e.showId=+e.seqNo.slice(8),e.seqNo=e.seqNo,e}))},onTapNavigator:function(e){try{this.stats("click_b_C6SWw",{type:e.currentTarget.dataset.type,cinemaid:this.cinemaId,custom:{seq_number:e.currentTarget.dataset.seqno}})}catch(e){this.reportError(e)}var t=e.currentTarget.dataset.tip;t?this.toast(t,1e3):this.onTapNavi(e)},touchstart:function(e){this.finger&&this.finger.start(e)},touchmove:function(e){this.finger&&this.finger.move(e)},touchend:function(e){this.finger&&this.finger.end(e)},touchcancel:function(e){this.finger&&this.finger.cancel(e)},clickVipInfo:function(t){var i=t.currentTarget.dataset.url,o=this.data.cinema&&this.data.cinema.vipInfo||{},n=o.superScript,s=o.desc;try{this.setTag("movie",e({},m.val_cid,{bid:"click_b_s6YNr",cinemaid:this.cinemaId,cardstatus:s&&s.indexOf("续费")>-1?1:0,is_card_sales:n?1:0})),this.stats("click_b_s6YNr",{cinemaid:this.cinemaId,custom:{cardstatus:s&&s.indexOf("续费")>-1?1:0,is_card_sales:n?1:0}})}catch(t){}a.goto(i)},getDealList:function(){var e=this;if(!Number.isNaN(this.cinemaId)){var i=a.$user,o=a.$location;a.request().get("/goods/queryDealList.json").query({cinemaId:this.cinemaId,channel:12,channelId:a.channelId,uuid:a.$uuidV2,ci:o.city?o.city.id:1,userid:i.userId}).header({token:i.token}).host("api").decrawler().then((function(i){if(200===i.statusCode&&i.body.success&&i.body.data.dealList){var a=e.cinemaId,o=[];i.body.data.divideDealList&&e.changeDealData(i.body.data.divideDealList,i.body.data.totalCount,o);var n=i.body.data.dealList.filter((function(e){return!e.groupDealFlag})).map((function(t,i){return t.imageUrl=t.imageUrl.replace(/(w.h\/)/,""),e.stats("view","b_h9y71d6k",{index:i,cinemaid:a}),t})),s=i.body.data.activity;s&&(s.jumpUrl&&e.stats("b_qs95cx2t",{cinemaid:a}),s.cinemaChannelBanner&&s.cinemaChannelBanner.imageUrl&&e.stats("b_wvrzcnyy",{cinemaid:a}),s.couponInfoList&&s.couponInfoList.length&&(s.couponInfoList=s.couponInfoList.map((function(e){return 1===e.couponType&&(e.value=parseFloat((.01*e.value).toFixed(2))),e})))),o.forEach((function(t){"推荐"==t&&e.stats("b_5cyzd9xw",{cinemaid:a,maipin_category:t})})),o.length||e.stats("b_fn1y31i6",{cinemaid:a}),e.setData(t({},i.body.data,{dealList:n}),(function(){n.length>0&&e.stats("view","b_movie_obi227xs_mv",{cinemaid:a})}))}})).catch((function(t){e.reportError(t)}))}},changeDealData:function(e,t,i){var a=this;e.forEach((function(e){i.push(e.title),e.restTitle=e.title.slice(0,-1),e.dealList=e.dealList.filter((function(e){return!e.groupDealFlag})).map((function(e,t){return e.imageUrl=e.imageUrl.replace(/(w.h\/)/,""),e})),e.sliceList=[],t>7&&e.total>e.showCount&&(a.stats("view","b_r3tbr1ta",{cinemaid:a.data.cinema.cinemaId,maipin_category:e.title}),e.sliceList=e.dealList.slice(0,e.showCount))}))},tapCell:function(e){var t=e.currentTarget.dataset,i=t.url,o=t.tip;t.redirect,i?a.goto(i):this.toast(o||"很抱歉，无法进入在线选座")},gotoDealCenter:function(e){a.goto("/pages/dealsub/deal-center?cinemaId="+this.cinemaId+"&from=online")},onDealCouponModalHide:function(e){this.setData({showDealCouponModal:!1}),e.detail&&!0===e.detail.jumpToAnchor&&this.getDealAreaScrollOffect()},showDealCouponModal:function(t){this.setData({showDealCouponModal:!0}),this.setTag("movie",e({},m.val_cid,{bid:"b_movie_obi227xs_mc",cinemaid:this.cinemaId})),this.stats("b_movie_obi227xs_mc",{cinemaid:this.data.cinema.cinemaId}),this.onTapNavi(t)},getDealAreaScrollOffect:function(){wx.createSelectorQuery().select("#deal-list-title").fields({rect:!0},(function(e){!function(e){wx.createSelectorQuery().selectViewport().scrollOffset((function(t){wx.pageScrollTo({scrollTop:t.scrollTop+e})})).exec()}(e.top)})).exec()},onDealCouponDataUpdate:function(e){e.detail&&e.detail.couponInfoList&&this.setData({activity:t({},this.data.activity,{couponInfoList:e.detail.couponInfoList})})},showActDetail:function(e){var t=e.currentTarget.dataset.url;this.getPreInfoDetail(t)},getPreInfoDetail:function(e){e=e.replace("http://","https://"),wx.canIUse("web-view")?a.goto(e):this.toast("微信版本过低，请升级后查看")},doNothing:function(){},onShareAppMessage:function(){var e=this.data,i=e.day,o=e.movie,n=e.cinema,s=o.id,c="/pages/cinemasub/cinema?"+a.shareParams(t({},this.options,{day:i,movieId:s})),r="pages/movie/index?redirect="+(c=encodeURIComponent(c));return this.stats("b_movie_cqb84pfj_mc",{cinemaid:n&&n.cinemaId,movie_id:s,movieId:s}),{title:"想去"+n.nm+"看个电影，一起吗？",path:r}},showBuy:function(e){this.setData({showBuy:e.detail.showBuy,buyImg:e.detail.buyImg})},handleCollect:function(){var e=this;a.checkLogin({success:function(){var t=a.$user,i=e.data.isCollect,o="/mmcs/cinema/collect.json";i&&(o="/mmcs/cinema/cancelCollect.json"),a.request().post(o).send({cinemaId:e.cinemaId,userid:t.userId,channelId:a.channelId}).header({token:t.token}).host("api").ta().end().then((function(t){if(t.body&&t.body.success){a.emit("doCollect");var o=!i;a.emit("search-cinema-follow-status",{cinemaId:e.cinemaId,followStatus:o?1:0}),e.setData({isCollect:o}),e.toast(t.body&&t.body.data,1500)}else e.toast(t.body&&t.body.errMsg||"收藏失败，请重试",1500)})).catch((function(t){e.toast("收藏失败，请重试",1500)})),e.stats("b_movie_iooikii0_mc",{custom:{click_type:i?"cancel":"mark"},cinemaid:e.cinemaId})}})}};a.MoviePage(m)}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/cinema.js'});require("pages/cinemasub/cinema.js");$gwx28_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_1 || [];
function gz$gwx28_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBannerShow']])
Z([[7],[3,'animation']])
Z([3,'bonus-banner'])
Z([3,'banner-right'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasBonus']],[[2,'!'],[[7],[3,'bonusStatus']]]],[[2,'!'],[[7],[3,'timeover']]]])
Z([3,'timeout'])
Z([3,'banner-time'])
Z([[7],[3,'bonusEndTime']])
Z([[7],[3,'timeover']])
Z([[2,'&&'],[[7],[3,'hasBonus']],[[7],[3,'bonusStatus']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasBonus']]],[[7],[3,'hasActivity']]],[[2,'!'],[[7],[3,'isLogin']]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']],[1,2]]])
Z([[7],[3,'displaySecondTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_1=true;
var x=['./pages/cinemasub/components/bonus-banner/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_1_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'view',['animation',1,'class',1],[],e,s,gg)
var o8D=_n('view')
_rz(z,o8D,'class',3,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,4,e,s,gg)){x9D.wxVkey=1
var hCE=_mz(z,'count-down',['bind:callback',5,'customClass',1,'params',2],[],e,s,gg)
_(x9D,hCE)
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,8,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(o8D,fAE)
if(_oz(z,9,e,s,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(o8D,cBE)
if(_oz(z,10,e,s,gg)){cBE.wxVkey=1
}
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
_(e6D,o8D)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,11,e,s,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
_(t5D,e6D)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/bonus-banner/_index.wxml'] = [$gwx28_XC_1, './pages/cinemasub/components/bonus-banner/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/bonus-banner/_index.wxml'] = $gwx28_XC_1( './pages/cinemasub/components/bonus-banner/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/bonus-banner/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/bonus-banner/_index.js";define("pages/cinemasub/components/bonus-banner/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,n){var i=[],e=!0,o=!1,a=void 0;try{for(var r,s=t[Symbol.iterator]();!(e=(r=s.next()).done)&&(i.push(r.value),!n||i.length!==n);e=!0);}catch(t){o=!0,a=t}finally{try{!e&&s.return&&s.return()}finally{if(o)throw a}}return i}(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=getApp();n.MovieComponent({data:{bonusInfo:{},activityInfo:{},hasBonus:!1,hasActivity:!1,isBannerShow:!1,bonusStatus:!1,isLogin:!1,title:"",secondTitle:"",starImg:"",timeover:!1,bonusEndTime:{},displaySecondTitle:!0},methods:{getBonusBannerData:function(t){var i=this,e=t.movieId,o=t.activityCode;return new Promise((function(t){i.getRiskParams().then((function(a){var r=n.$user&&n.$user.token;n.request().post("/market/chief/bonus/draw.json").header({token:r}).send({activityCode:o,channelId:n.channelId,movieId:e,riskParams:a,token:r}).host("api").ta().end().then((function(o){if(o&&o.body&&o.body.success){var a,r=o.body.data,s=r.hasBonus,u=r.hasActivity,c=r.bonusInfo,d=r.activityInfo,l=!1,v=!!r.loginStatus,f="",m="",h="",y={},p=!1,g=!0;if(s=s&&"{}"!==JSON.stringify(c),u=u&&"{}"!==JSON.stringify(d),a=s||u,s?(l=!!c.bonusStatus,f=c.title,m=c.secondTitle,h=c.chiefAvatarUrl,y={key:"bonus-banner",endTime:c.bonusEndTime,colonStyle:!0},c.bonusEndTime-Date.now()>0&&(p=!1)):!s&&u&&(f=d.title,m=d.secondTitle,h=d.chiefAvatarUrl,g=1!==d.activityStatus),i.setData({bonusInfo:c,activityInfo:d,isBannerShow:a,bonusStatus:l,hasBonus:s,hasActivity:u,isLogin:v,title:i.formatTitle(f,"main-title"),secondTitle:i.formatTitle(m,"eill"),starImg:n.img(h,200,200),bonusEndTime:y,timeover:p,displaySecondTitle:g},(function(){t(i.data.isBannerShow)})),setTimeout((function(){i.bannerAnimation()}),200),a){var b="";v?s?b=l?"used":"unused":u&&(0===d.activityStatus?b="sellout":1===d.activityStatus&&(b="finish")):b="logout",i.stats("view","b_movie_ja5vjzuc_mv",{movie_id:e,status:b})}}})).catch((function(t){i.reportError([{message:"主创红包-上映影院领券接口失败-"+t.message,error:t}])}))}))}))},bannerAnimation:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease"});t.height("200rpx").step(),this.setData({animation:t.export()})},getRiskParams:function(){var i=n.$location&&n.$location.city&&n.$location.city.id||1,e=n.clientType,o=n.version,a=n.appId,r=n.$openId,s=n.$uuid;return new Promise((function(u){n.riskWrapper((function(n){var c=t(n,3),d=c[0],l=c[1],v=c[2];u({uuid:s,openId:r,appId:a,version:o,clientType:e,cityId:i,userAgent:"wxapp",cookie:"",code:d&&d.code?d.code:"",deviceInfoByQQ:l,wechatFingerprint:v})}),{noLoginCode:!0})}))},timeout:function(){this.setData({timeover:!0})},formatTitle:function(t){for(var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i="",e=0;e<t.length;e++)i+="{"===t.charAt(e)?'<span class="light">':"}"===t.charAt(e)?"</span>":t.charAt(e);return'<div class="'+n+'">'+i+"</div>"}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/bonus-banner/_index.js'});require("pages/cinemasub/components/bonus-banner/_index.js");$gwx28_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_2 || [];
function gz$gwx28_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponsBottomModal'])
Z([3,'doNothing'])
Z([a,[3,'bottom-modal value '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'is-phone-x'],[1,'']]])
Z([3,'body'])
Z([3,'couponScroll'])
Z([3,'scroll-container'])
Z([3,'true'])
Z([[2,'>'],[[6],[[7],[3,'adData']],[3,'length']],[1,0]])
Z(z[7])
Z([[2,'>'],[[6],[[7],[3,'couponsData']],[3,'length']],[1,0]])
Z([[7],[3,'couponsData']])
Z([3,'index'])
Z([3,'gotoCouponDetail'])
Z([3,'available-codes-container coupons-scroll-view'])
Z([[7],[3,'item']])
Z([3,'b_movie_k9ukod7w_mv'])
Z([a,[3,'coupon-'],[[6],[[7],[3,'item']],[3,'batchId']],[3,'-'],[[7],[3,'index']]])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'coupon_id',[[6],[[7],[3,'item']],[3,'batchId']]]])
Z([3,'price-container'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'couponType']],[3,'voucher']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'couponType']],[3,'coinCertificate']]],[[6],[[7],[3,'item']],[3,'dimType']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'couponType']],[3,'discount']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'couponType']],[3,'price']]])
Z([[6],[[7],[3,'item']],[3,'tagImg']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_2=true;
var x=['./pages/cinemasub/components/couponsModal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_2_1()
var cEE=_n('bottomModal')
_rz(z,cEE,'id',0,e,s,gg)
var oFE=_mz(z,'view',['catchtouchmove',1,'class',1,'slot',2],[],e,s,gg)
var lGE=_mz(z,'scroll-view',['bindscroll',4,'class',1,'scrollY',2],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,7,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,8,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(lGE,eJE)
if(_oz(z,9,e,s,gg)){eJE.wxVkey=1
}
var oLE=_v()
_(lGE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_mz(z,'view',['bindtap',12,'class',1,'data-item',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5],[],fOE,oNE,gg)
var oTE=_n('view')
_rz(z,oTE,'class',18,fOE,oNE,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,19,fOE,oNE,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,20,fOE,oNE,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
if(_oz(z,21,fOE,oNE,gg)){tWE.wxVkey=1
}
var eXE=_v()
_(oTE,eXE)
if(_oz(z,22,fOE,oNE,gg)){eXE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
tWE.wxXCkey=1
eXE.wxXCkey=1
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,23,fOE,oNE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,10,xME,e,s,gg,oLE,'item','index','index')
var bKE=_v()
_(lGE,bKE)
if(_oz(z,24,e,s,gg)){bKE.wxVkey=1
}
aHE.wxXCkey=1
tIE.wxXCkey=1
eJE.wxXCkey=1
bKE.wxXCkey=1
_(oFE,lGE)
_(cEE,oFE)
_(r,cEE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/couponsModal/_index.wxml'] = [$gwx28_XC_2, './pages/cinemasub/components/couponsModal/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/couponsModal/_index.wxml'] = $gwx28_XC_2( './pages/cinemasub/components/couponsModal/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/couponsModal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/couponsModal/_index.js";define("pages/cinemasub/components/couponsModal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../constant/myt"),e=getApp(),i=e.require("scripts/utils"),o=i.formatDate,a=i.debounce,n={voucher:1,coinCertificate:2,discount:4,price:5},s={1:"代金券",2:"通兑券",4:"折扣券",5:"定价券"},c=1,r=2,d="//p0.meituan.net/scarlett/fc44ac552c856fa547701227034160ef713.png",u="//p1.meituan.net/scarlett/48b2f0cdc27730cd327a2334063cf473774.png";e.MovieComponent({properties:{ads:{type:Array,value:[]},availableCodes:{type:Array,value:[]},movieId:{type:Number,value:0}},data:{couponType:n,adData:[],couponsData:[],isIphoneX:e.isIphoneX,cityId:e.getPropSafely("$location.city.id",e,0),statsMap:[]},methods:{show:function(){this.initData(),this.selectComponent("#couponsBottomModal").showModal(),this.couponViewReport=a(this.couponViewReport.bind(this),500),this.couponViewReport()},initData:function(){var t=this,e=this.data,i=e.availableCodes,o=e.ads;if(i&&i.length>0){var a=i.map((function(e){return e.valueIsLong=t.getValueLengthState(e.type,e.codeValue),e.codeValueStr=t.getCodeValue(e.type,e.codeValue),e.tagImg=t.getTagImg(e.tag),e.couponName=s[""+e.type],t.getLastTime(e),e}));this.setData({couponsData:a})}if(o&&o.length>0){var n=o;o.length>3&&(n=o.slice(0,3)),this.setData({adData:n})}},getValueLengthState:function(t,e){var i=!1;return t!==n.coinCertificate&&e.toString().length>4&&(i=!0),i},getCodeValue:function(t,i){return t===n.discount?Number(Number(i/1e3).toFixed(1)):e.price(i/100)},getLastTime:function(t){if(!t.endTime)return"";var e=new Date,i=t.endTime-e.getTime(),a="";if(i>6048e5)t.lastSevenDays=!1,a=o(new Date(t.endTime),"yyyy-MM-dd");else{t.lastSevenDays=!0;for(var n=0;n<7;n++)if(i<=24*(n+1)*60*60*1e3){a="还剩"+(n+1)+"天到期";break}}t.endTimeStr=a},getTagImg:function(t){var e="";return t===c?e=d:t===r&&(e=u),e},gotoBannerCoupon:function(i){var o=i.currentTarget.dataset.item;t.props.stats(t.mge_bid,{positionId:o.positionId,ad_id:o.adId,materialId:o.materialId,ci:this.data.cityId,movie_id:this.data.movieId}),e.goto(o.link)},gotoCouponDetail:function(t){var i=t.currentTarget.dataset.item;this.stats("b_movie_k9ukod7w_mc",{movie_id:this.data.movieId,coupon_id:i.batchId}),e.goto(i.couponDetailUrl)},gotoUseCoupon:function(t){var i=t.currentTarget.dataset.item,o=i.toUseUrl;-1===o.indexOf("movieId")&&(o=o+(-1===o.indexOf("?")?"?":"&")+"movieId="+this.data.movieId),this.setTag("movie",function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},"c_mini_cinema_movie",{bid:"b_movie_ktk5a5i0_mc",movie_id:this.data.movieId,coupon_id:i.batchId})),this.stats("b_movie_ktk5a5i0_mc",{movie_id:this.data.movieId,coupon_id:i.batchId}),e.goto(o)},couponScroll:function(t){this.couponViewReport()},couponViewReport:function(){var t=this;wx.createSelectorQuery().in(this).selectAll(".coupons-scroll-view").boundingClientRect().exec((function(i){if(!i[0])return!1;var o=e.systemInfoSync(),a=o.windowWidth,n=o.windowHeight;i[0].forEach((function(e,i){var o=e.dataset,s=o.view_bid,c=o.view_lab,r=o.val_lab,d=o.view_key,u=t.data.statsMap,l=e.width>0&&e.height>0,p=(e.left+e.right)/2,m=(e.top+e.bottom)/2;s&&(p>=0&&p<=a&&m>=0&&m<=n)&&l&&!u[d||i]&&(t.stats("view",s,c||r),u[d||i]=!0,t.setData({statsMap:u}))}))}))},closeBottomModal:function(){this.selectComponent("#couponsBottomModal").hideModal()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/couponsModal/_index.js'});require("pages/cinemasub/components/couponsModal/_index.js");$gwx28_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_3 || [];
function gz$gwx28_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickCube'])
Z([a,[3,'enter-cube '],[[7],[3,'type']],[3,'-cube one-px-border-radius '],[[2,'?:'],[[2,'>'],[[7],[3,'cubeCount']],[1,3]],[1,'sm-enter-cube'],[[2,'?:'],[[2,'==='],[[7],[3,'cubeCount']],[1,3]],[1,'mid-enter-cube'],[1,'']]]])
Z([[6],[[7],[3,'cubeInfo']],[3,'desc']])
Z([[6],[[7],[3,'cubeInfo']],[3,'superScript']])
Z(z[1][2])
Z([[6],[[7],[3,'cubeInfo']],[3,'url']])
Z([[2,'&&'],[[2,'<'],[[7],[3,'cubeCount']],[1,3]],[[2,'!=='],[[7],[3,'type']],[1,'meetingInfo']]])
Z([[2,'&&'],[[2,'<'],[[7],[3,'cubeCount']],[1,3]],[[2,'==='],[[7],[3,'type']],[1,'meetingInfo']]])
Z([[2,'||'],[[6],[[7],[3,'cubeInfo']],[3,'hasProm']],[[6],[[7],[3,'cubeInfo']],[3,'superScript']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_3=true;
var x=['./pages/cinemasub/components/cube/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_3_1()
var oZE=_mz(z,'view',['bindtap',0,'class',1,'data-desc',1,'data-superscript',2,'data-type',3,'data-url',4],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,6,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,7,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,8,e,s,gg)){f3E.wxVkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
_(r,oZE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/cube/_index.wxml'] = [$gwx28_XC_3, './pages/cinemasub/components/cube/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/cube/_index.wxml'] = $gwx28_XC_3( './pages/cinemasub/components/cube/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/cube/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/cube/_index.js";define("pages/cinemasub/components/cube/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,i,t){return i in e?Object.defineProperty(e,i,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[i]=t,e}var i=getApp(),t={saleInfo:"b_pazycdhh",cinemaCouponPackInfo:"b_movie_gg1l2u3m_mc",vipInfo:"click_b_Nz6Fi",couponInfo:"click_b_DO3DR"};i.MovieComponent({properties:{cinemaId:String,cubeInfo:Object,type:String,cubeCount:Number},data:{},methods:{clickCube:function(n){var a=this.properties.cinemaId,o=n.currentTarget.dataset,c=o.type,s=o.url,m=o.desc,r=o.superscript,d="c_mini_cinema_schedule",p=t[c];if("vipInfo"===c){var l="";-1!==m.indexOf("开卡")?l=0:-1!==m.indexOf("续费")&&(l=1),this.setTag("movie",e({},d,{bid:p,cinemaid:a,cardstatus:l})),this.stats(t[c],{cinemaid:a,cardstatus:l})}else"couponInfo"===c?(this.setTag("movie",e({},d,{bid:p,cinemaid:a,label:r?1:0})),this.stats(t[c],{cinemaid:a,custom:{label:r?1:0}})):(this.setTag("movie",e({},d,{bid:p,cinemaid:a})),this.stats(t[c],{cinemaid:a}));if("saleInfo"===c)i.goto("/pages/dealsub/deal-center?cinemaId="+a+"&from=online"),this.setTag("movie",e({},d,{bid:"click_b_nqWxn",cinemaid:a})),this.stats("click_b_nqWxn",{cinemaid:a});else if("vipInfo"===c){var b=decodeURIComponent(s).split("?");s="/pages/membercard/new-card?crystalCardId="+b[0].split("/")[b[0].split("/").length-1]+"&cinemaId="+a+"&fromShow=1&originType=4",i.goto(s)}else"cinemaCouponPackInfo"===c?(/^http(s)?:\/\/store-m/.test(s)&&(s=s.replace(/http(s)?:\/\/store-m/,"https://store")),s+="&from=wxapp",i.goto(s)):"couponInfo"===c?(s=encodeURIComponent(s),i.goto("/pages/webview/webview?url="+s)):"meetingInfo"===c&&(i.goto("/pages/cinemasub/fan-meeting-list?cinemaId="+a),this.setTag("movie",e({},d,{bid:"click_b_9z8vt",cinemaid:a})),this.stats("click_b_9z8vt",{cinemaid:a}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/cube/_index.js'});require("pages/cinemasub/components/cube/_index.js");$gwx28_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_4 || [];
function gz$gwx28_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-navigation-wrap'])
Z([[7],[3,'posterImage']])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'navigtaionHeight']],[1,8]],[3,'px']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_4=true;
var x=['./pages/cinemasub/components/movie-navigation/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_4_1()
var h5E=_n('view')
_rz(z,h5E,'class',0,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,1,e,s,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(h5E,c7E)
if(_oz(z,2,e,s,gg)){c7E.wxVkey=1
var o8E=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,6,e,s,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
_(c7E,o8E)
}
o6E.wxXCkey=1
c7E.wxXCkey=1
_(r,h5E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = [$gwx28_XC_4, './pages/cinemasub/components/movie-navigation/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = $gwx28_XC_4( './pages/cinemasub/components/movie-navigation/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/movie-navigation/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/movie-navigation/_index.js";define("pages/cinemasub/components/movie-navigation/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({externalClasses:["custom-navigtaion-class"],properties:{navigationText:String,navigationDesc:String,beforeBackHooks:null,customBack:null,showBackImage:Boolean,navBgColor:{type:String,value:""},posterImage:{type:String,value:""},navType:Number,navOpacity:Number,darkBack:Boolean},attached:function(){var t=e.systemInfoSync();e.isIphone||wx.hideShareMenu(),this.setData({showBackImage:getCurrentPages().length>1||this.data.showBackImage,navigtaionFontSize:t.fontSizeSetting,navigtaionHeight:t.statusBarHeight,isIphone:e.isIphone})},methods:{back:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,i){try{var o=t[r](i),c=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(c).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function n(){var a,r,i,o;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t.stats("b_movie_l3834ie8_mc"),!t.clicked){n.next=3;break}return n.abrupt("return");case 3:if(a=t.data,r=a.beforeBackHooks,!(i=a.customBack)||"function"!=typeof i){n.next=10;break}return t.clicked=!0,n.next=8,i();case 8:return t.clicked=!1,n.abrupt("return");case 10:if(o=getCurrentPages().length>1?-1:"/pages/movie/index",!r||"function"!=typeof r){n.next=23;break}return t.clicked=!0,n.prev=13,n.next=16,r();case 16:n.next=20;break;case 18:n.prev=18,n.t0=n.catch(13);case 20:e.goto(o),n.next=24;break;case 23:e.goto(o);case 24:t.clicked=!1;case 25:case"end":return n.stop()}}),n,t,[[13,18]])})))()},setNavigationHide:function(e){this.setData({hide:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/movie-navigation/_index.js'});require("pages/cinemasub/components/movie-navigation/_index.js");$gwx28_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_5 || [];
function gz$gwx28_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBannerShow']])
Z([3,'banner-bg'])
Z([[7],[3,'displaySecondTitle']])
Z([3,'banner-right'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasBonus']],[[2,'!'],[[7],[3,'bonusStatus']]]],[[2,'!'],[[7],[3,'timeover']]]])
Z([3,'timeout'])
Z([3,'banner-time'])
Z([[7],[3,'bonusEndTime']])
Z([[7],[3,'timeover']])
Z([[2,'&&'],[[7],[3,'hasBonus']],[[7],[3,'bonusStatus']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasBonus']]],[[7],[3,'hasActivity']]],[[2,'!'],[[7],[3,'isLogin']]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_5=true;
var x=['./pages/cinemasub/components/new-bonus-banner/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_5_1()
var tAF=_v()
_(r,tAF)
if(_oz(z,0,e,s,gg)){tAF.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',1,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,2,e,s,gg)){bCF.wxVkey=1
}
var oDF=_n('view')
_rz(z,oDF,'class',3,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,4,e,s,gg)){xEF.wxVkey=1
var hIF=_mz(z,'count-down',['bind:callback',5,'customClass',1,'params',2],[],e,s,gg)
_(xEF,hIF)
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,8,e,s,gg)){oFF.wxVkey=1
}
var fGF=_v()
_(oDF,fGF)
if(_oz(z,9,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oDF,cHF)
if(_oz(z,10,e,s,gg)){cHF.wxVkey=1
}
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
fGF.wxXCkey=1
cHF.wxXCkey=1
_(eBF,oDF)
bCF.wxXCkey=1
_(tAF,eBF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.wxml'] = [$gwx28_XC_5, './pages/cinemasub/components/new-bonus-banner/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.wxml'] = $gwx28_XC_5( './pages/cinemasub/components/new-bonus-banner/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/new-bonus-banner/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/new-bonus-banner/_index.js";define("pages/cinemasub/components/new-bonus-banner/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var n=[],e=!0,o=!1,a=void 0;try{for(var r,s=t[Symbol.iterator]();!(e=(r=s.next()).done)&&(n.push(r.value),!i||n.length!==i);e=!0);}catch(t){o=!0,a=t}finally{try{!e&&s.return&&s.return()}finally{if(o)throw a}}return n}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=getApp();i.MovieComponent({properties:{bgColor:{type:String,value:"#fff"},city:{type:Number,value:null}},data:{bonusInfo:{},activityInfo:{},hasBonus:!1,hasActivity:!1,isBannerShow:!1,bonusStatus:!1,isLogin:!1,title:"",secondTitle:"",starImg:"",timeover:!1,bonusEndTime:{},displaySecondTitle:!0},methods:{getBonusBannerData:function(t){var n=this,e=t.movieId,o=t.activityCode;return new Promise((function(t){n.getRiskParams().then((function(a){var r=i.$user&&i.$user.token;i.request().post("/market/chief/bonus/drawV2.json").header({token:r}).send({activityCode:o,channelId:i.channelId,movieId:e,riskParams:a,token:r}).host("api").ta().end().then((function(o){if(o&&o.body&&o.body.success){var a,r=o.body.data,s=r.hasBonus,u=r.hasActivity,c=r.bonusInfo,d=r.activityInfo,l=!1,v=!!r.loginStatus,f="",m="",h="",y={},p=!1,g=!0;if(s=s&&"{}"!==JSON.stringify(c),u=u&&"{}"!==JSON.stringify(d),a=s||u,s?(l=!!c.bonusStatus,f=c.title,m=c.secondTitle,h=c.chiefAvatarUrl,y={key:"bonus-banner",endTime:c.bonusEndTime,colonStyle:!0},c.bonusEndTime-Date.now()>0&&(p=!1)):!s&&u&&(f=d.title,m=d.secondTitle,h=d.chiefAvatarUrl,g=1!==d.activityStatus),n.setData({bonusInfo:c,activityInfo:d,isBannerShow:a,bonusStatus:l,hasBonus:s,hasActivity:u,isLogin:v,title:n.formatTitle(f,"main-title"),secondTitle:n.formatTitle(m,"eill"),starImg:i.img(h,200,200),bonusEndTime:y,timeover:p,displaySecondTitle:g},(function(){t(n.data.isBannerShow)})),setTimeout((function(){n.bannerAnimation()}),100),a){var b="";v?s?b=l?"used":"unused":u&&(0===d.activityStatus?b="sellout":1===d.activityStatus&&(b="finish")):b="logout",n.stats("view","b_movie_ja5vjzuc_mv",{movie_id:e,status:b})}}})).catch((function(t){n.reportError([{message:"主创红包-上映影院领券接口失败-"+t.message,error:t}])}))}))}))},bannerAnimation:function(){var t=this,i=wx.createAnimation({duration:500,timingFunction:"ease"});i.height("180rpx").step(),this.setData({animation:i.export()}),setTimeout((function(){t.triggerEvent("afterAnimation")}),600)},getRiskParams:function(){var n=this.data.city||i.$location&&i.$location.city&&i.$location.city.id||1,e=i.clientType,o=i.version,a=i.appId,r=i.$openId,s=i.$uuid;return new Promise((function(u){i.riskWrapper((function(i){var c=t(i,3),d=c[0],l=c[1],v=c[2];u({uuid:s,openId:r,appId:a,version:o,clientType:e,cityId:n,userAgent:"wxapp",cookie:"",code:d&&d.code?d.code:"",deviceInfoByQQ:l,wechatFingerprint:v})}),{noLoginCode:!0})}))},timeout:function(){this.setData({timeover:!0})},formatTitle:function(t){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!t)return"";for(var n="",e=0;e<t.length;e++)n+="{"===t.charAt(e)?'<span class="light">':"}"===t.charAt(e)?"</span>":t.charAt(e);return'<div class="'+i+'">'+n+"</div>"}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/new-bonus-banner/_index.js'});require("pages/cinemasub/components/new-bonus-banner/_index.js");$gwx28_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_6 || [];
function gz$gwx28_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doNothing'])
Z([3,'select-bar'])
Z([3,'select-body'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,0]],[3,'isActive']]]],[[8],'selectItems',[[7],[3,'brandAreaItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'areaScrollerHeight',[[7],[3,'areaScrollerHeight']]]],[[8],'cinemaNoticeShow',[[7],[3,'cinemaNoticeShow']]]],[[8],'releaseNoticeShow',[[7],[3,'releaseNoticeShow']]]],[[8],'cityName',[[7],[3,'cityName']]]],[[8],'locationCityName',[[7],[3,'locationCityName']]]])
Z([3,'area-selector'])
Z([[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,1]],[3,'isActive']]]],[[8],'subItems',[[6],[[7],[3,'sortItems']],[3,'subItems']]]],[[8],'selected',[[6],[[7],[3,'selectedItems']],[3,'sort']]]])
Z([3,'sort-selector'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,2]],[3,'isActive']]]],[[8],'subItems',[[6],[[6],[[7],[3,'brandAreaItems']],[3,'brand']],[3,'subItems']]]],[[8],'selected',[[6],[[7],[3,'selectedItems']],[3,'brandId']]]],[[8],'selectorHeight',[[7],[3,'selectorHeight']]]],[[8],'cinemaNoticeShow',[[7],[3,'cinemaNoticeShow']]]],[[8],'releaseNoticeShow',[[7],[3,'releaseNoticeShow']]]])
Z([3,'brand-selector'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,3]],[3,'isActive']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'clienWidth',[[7],[3,'clienWidth']]]],[[8],'filterItems',[[7],[3,'filterItems']]]],[[8],'featureInnerHeight',[[7],[3,'featureInnerHeight']]]],[[8],'featureEmpty',[[7],[3,'featureEmpty']]]],[[8],'timeRangeText',[[7],[3,'timeRangeText']]]],[[8],'rangeValues',[[7],[3,'rangeValues']]]])
Z([3,'feature-selector'])
Z(z[8])
Z([[8],'hidden',[[2,'&&'],[[7],[3,'subItems']],[[6],[[7],[3,'subItems']],[3,'length']]]])
Z([3,'empty-pannel'])
Z(z[10])
Z(z[10])
Z([[7],[3,'hidden']])
Z([3,'feature-scroll'])
Z([a,[3,'max-height: '],[[7],[3,'featureInnerHeight']],[3,'px']])
Z([3,'onRangeChange'])
Z([3,'onRangeChangeEnd'])
Z([3,'72'])
Z([3,'108'])
Z([3,'range-slider'])
Z([3,'49'])
Z([3,'1'])
Z([[7],[3,'rangeValues']])
Z([3,'718'])
Z([[8],'hidden',[[2,'!'],[[2,'||'],[[7],[3,'featureEmpty']],[[2,'&&'],[[7],[3,'selectItems']],[[2,'==='],[[6],[[7],[3,'selectItems']],[3,'length']],[1,0]]]]]])
Z(z[13])
Z([[7],[3,'selectItems']])
Z([3,'id'])
Z([3,'feature-item-container'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'||'],[[7],[3,'featureEmpty']],[[2,'&&'],[[7],[3,'selectItems']],[[2,'==='],[[6],[[7],[3,'selectItems']],[3,'length']],[1,0]]]])
Z([[6],[[7],[3,'item']],[3,'showBtn']])
Z([3,'it'])
Z([[6],[[7],[3,'item']],[3,'subItems']])
Z(z[31])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'showBtn']],[[2,'!'],[[6],[[7],[3,'item']],[3,'toggle']]]],[[2,'<'],[[7],[3,'index']],[1,6]],[1,true]])
Z([[2,'!'],[[2,'||'],[[7],[3,'featureEmpty']],[[2,'&&'],[[7],[3,'selectItems']],[[2,'==='],[[6],[[7],[3,'selectItems']],[3,'length']],[1,0]]]]])
Z(z[4])
Z(z[4])
Z(z[16])
Z([3,'handleCityChange'])
Z([3,'city-bar'])
Z([3,'/pages/citys/citys'])
Z([3,'b_movie_xqep679a_mc'])
Z([[8],'custom',[[9],[[8],'city_id',[[7],[3,'reportCityId']]],[[8],'name',[[7],[3,'cityName']]]]])
Z([[7],[3,'cityName']])
Z([[2,'==='],[[7],[3,'locationCityName']],[[7],[3,'cityName']]])
Z([[8],'hidden',[[2,'||'],[[2,'&&'],[[7],[3,'selectItems']],[[6],[[6],[[6],[[7],[3,'selectItems']],[[6],[[7],[3,'activeAreaFilter']],[3,'type']]],[3,'subItems']],[3,'length']]],[[2,'&&'],[[7],[3,'activeAreaFilter']],[[6],[[6],[[7],[3,'activeAreaFilter']],[3,'subItems']],[3,'length']]]]])
Z(z[13])
Z(z[6])
Z(z[12])
Z(z[13])
Z(z[13])
Z([[2,'!'],[[7],[3,'hidden']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_6=true;
var x=['./pages/cinemasub/components/new-select-bar/_index.wxml'];d_[x[0]]={}
d_[x[0]]["brand-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var b=x[0]+':brand-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/new-select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,13,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],1,1791)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["feature-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var b=x[0]+':feature-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/new-select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',15,'hidden',1],[],e,s,gg)
var oD=_mz(z,'scroll-view',['scrollY',-1,'class',17,'style',1],[],e,s,gg)
var fE=_mz(z,'range-slider',['bind:rangechange',19,'bind:rangechangeEnd',1,'blockSize',2,'height',3,'id',4,'max',5,'min',6,'values',7,'width',8],[],e,s,gg)
_(oD,fE)
var cF=_v()
_(oD,cF)
var hG=_oz(z,29,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],1,2874)
var oJ=_v()
_(oD,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'view',['class',32,'data-name',1,'hidden',2],[],tM,aL,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,35,tM,aL,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
if(_oz(z,39,hU,cT,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
return oV
}
oR.wxXCkey=2
_2z(z,37,fS,tM,aL,gg,oR,'it','index','id')
xQ.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,30,lK,e,s,gg,oJ,'item','index','id')
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,40,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["area-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var b=x[0]+':area-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/new-select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',42,'hidden',1],[],e,s,gg)
var xC=_mz(z,'view',['catchtap',44,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,49,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,50,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
_(oB,xC)
var cF=_v()
_(oB,cF)
var hG=_oz(z,52,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,51,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],1,6379)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["sort-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var b=x[0]+':sort-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/new-select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,55,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],1,6663)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["empty-pannel"]=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var b=x[0]+':empty-pannel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/new-select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,57,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var cKF=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oLF=_n('view')
_rz(z,oLF,'class',2,e,s,gg)
var lMF=_v()
_(oLF,lMF)
var aNF=_oz(z,4,e,s,gg)
var tOF=_gd(x[0],aNF,e_,d_)
if(tOF){
var ePF=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
lMF.wxXCkey=3
tOF(ePF,ePF,lMF,gg)
gg.f=cur_globalf
}
else _w(aNF,x[0],1,826)
var bQF=_v()
_(oLF,bQF)
var oRF=_oz(z,6,e,s,gg)
var xSF=_gd(x[0],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[0],1,1062)
var fUF=_v()
_(oLF,fUF)
var cVF=_oz(z,8,e,s,gg)
var hWF=_gd(x[0],cVF,e_,d_)
if(hWF){
var oXF=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
fUF.wxXCkey=3
hWF(oXF,oXF,fUF,gg)
gg.f=cur_globalf
}
else _w(cVF,x[0],1,1211)
var cYF=_v()
_(oLF,cYF)
var oZF=_oz(z,10,e,s,gg)
var l1F=_gd(x[0],oZF,e_,d_)
if(l1F){
var a2F=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cYF.wxXCkey=3
l1F(a2F,a2F,cYF,gg)
gg.f=cur_globalf
}
else _w(oZF,x[0],1,1428)
_(cKF,oLF)
_(r,cKF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/new-select-bar/_index.wxml'] = [$gwx28_XC_6, './pages/cinemasub/components/new-select-bar/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/new-select-bar/_index.wxml'] = $gwx28_XC_6( './pages/cinemasub/components/new-select-bar/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/new-select-bar/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/new-select-bar/_index.js";define("pages/cinemasub/components/new-select-bar/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,s=Array(e.length);t<e.length;t++)s[t]=e[t];return s}return Array.from(e)}function t(e,t,s){return t in e?Object.defineProperty(e,t,{value:s,enumerable:!0,configurable:!0,writable:!0}):e[t]=s,e}var s,i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&(e[i]=s[i])}return e},a=require("../../../../scripts/utils"),r=getApp(),n={brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,sort:"default",hallType:-1,lang:-1,dim:-1,pre:-1,serve:-1,showStartTime:"00:00",showEndTime:"24:00"},c=["hallType","lang","dim","pre","serve"];r.MovieComponent({properties:{movieId:{type:Number,value:0},isAssignCity:{type:Boolean,value:!1}},data:(s={showBgModal:!1,selectItems:[],sortItems:{},brandAreaItems:{},selectedItems:n,filterItems:{showStartTime:"00:00",showEndTime:"24:00"},lastFilterItem:{},lastFilterCount:0,lastSelectedItems:null,lastSelectItems:null,filterCount:0,selectBarItems:[{type:"area",name:"全城",isActive:!1},{type:"sort",name:"推荐排序",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"筛选",isActive:!1}],activeAreaFilter:{type:"district",subType:"areaId",subItems:[]}},t(s,"lastFilterItem",{}),t(s,"cityName",r.$location.city&&r.$location.city.nm),t(s,"locationCityName",r.$location.locationCity&&r.$location.locationCity.nm),t(s,"featureEmpty",!1),t(s,"minValue",1),t(s,"maxValue",49),t(s,"dateList",["00:00","00:30","01:00","01:30","02:00","02:30","03:00","03:30","04:00","04:30","05:00","05:30","06:00","06:30","07:00","07:30","08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00","22:30","23:00","23:30","24:00"]),t(s,"rangeValues",[1,49]),t(s,"cityId",null),t(s,"timeRangeText","全天"),t(s,"reportCityId",null),s),observers:{rangeValues:function(e){var t,s=this.data.dateList,i=Math.round(e[0]),a=Math.round(e[1]);t=(i=Math.max(0,i-1))===(a=Math.min(a-1,48))?s[i]:0===i&&48===a?"全天":0===i&&48!==a?s[a]+"以前":0!==i&48===a?s[i]+"以后":s[i]+"-"+s[a],this.setData({timeRangeText:t})}},ready:function(){this.rangeSlider=this.selectComponent("#range-slider")},methods:{resetSelectedItems:function(e){var t=this.data,s=t.cityId,a=t.cityName,c=r.$location;e&&(a=c.city&&c.city.nm||"",s=null),this.rangeSlider&&this.rangeSlider._refresh&&(this.rangeSlider._refresh(),this.resetFeatureItems());var m={selectedItems:i({},n),filterItems:{showStartTime:"00:00",showEndTime:"24:00"},filterCount:0,activeAreaFilter:{type:"district",subType:"areaId",subItems:[]},selectBarItems:[{type:"area",name:(a||"")+"全城",isActive:!1},{type:"sort",name:"推荐排序",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"筛选",isActive:!1}],cityName:a,cityId:s};e&&(m.selectItems=[],m.sortItems={},m.brandAreaItems={}),this.setData(m)},setSelectedItems:function(e){var t=this.data.dateList,s=e.cityId,a=e.cityName,c=r.$location,m=i({},e);delete m.cityId,delete m.cityName;var o=i({},n),l=Object.assign(o,m),d={hallType:l.hallType||-1,lang:l.lang||-1,dim:l.dim||-1,pre:l.pre||-1,serve:l.serve||-1,showStartTime:l.showStartTime||"00:00",showEndTime:l.showEndTime||"24:00"},h=[t.indexOf(l.showStartTime)+1,t.indexOf(l.showEndTime)+1],I=this.getFilterCount(d);this.data.isAssignCity||(a=c.city&&c.city.nm||"");var u={selectedItems:l,filterItems:d,filterCount:I||0,activeAreaFilter:{type:"district",subType:"areaId",subItems:[]},selectBarItems:[{type:"area",name:(a||"")+"全城",isActive:!1},{type:"sort",name:"推荐排序",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:I?"筛选 "+I:"筛选",isActive:!1}],cityName:a,cityId:s=s||c.city&&c.city.id||null,rangeValues:h};this.setData(u),this.rangeSlider&&this.rangeSlider._refresh()},onTapBrandItem:function(e){var t=e.currentTarget.dataset,s=t.id,i=t.name,a=this.data,r=a.selectedItems,n=a.selectBarItems;n[2].name=-1===s?"品牌":i,r.brandId=s,this.setData({selectedItems:r,selectBarItems:n}),this.toggleSelectBar(-1),this.noticeRefreshCinema(r),this.stats("b_movie_w0s74o1o_mc",{custom:{name:i,id:s}})},onTapSortItem:function(e){var t=this,s=e.currentTarget.dataset,i=s.code,a=s.name,n=this.data,c=n.selectedItems,m=n.selectBarItems;"distance"===i?r.checkLocationAuth().then((function(){m[1].name=-1===i?"推荐排序":a,c.sort=i,t.setData({selectedItems:c,selectBarItems:m}),t.toggleSelectBar(-1),t.noticeRefreshCinema(c)})):(m[1].name=-1===i?"推荐排序":a,c.sort=i,this.setData({selectedItems:c,selectBarItems:m}),this.toggleSelectBar(-1),this.noticeRefreshCinema(c)),this.stats("b_movie_3cgjwjmr_mc",{custom:{click_type:i}})},onTapFeatureItem:function(s){var a=s.currentTarget.dataset,r=a.code,n=a.name,c=a.type,m=this.data,o=m.filterItems,l=m.selectItems,d=m.selectBarItems,h=o[c],I=void 0;if(h&&Array.isArray(h)){var u=h.indexOf(r);-1!==u?((I=[].concat(e(h))).splice(u,1),0===I.length&&(I=-1)):(I=[].concat(e(h))).push(r)}else I=[r];for(var f in l)l[f].type===c&&l[f].subItems&&l[f].subItems.length&&l[f].subItems.forEach((function(e){e.code===r&&(e.active=!e.active)}));var y=i({},o,t({},c,I)),v=this.getFilterCount(y);d[3].name=v?"筛选 "+v:"筛选",this.setData({filterItems:y,filterCount:v,selectBarItems:d,selectItems:l}),this.stats("b_movie_5k26hslj_mc",{type:c,custom:{id:r,name:n}})},resetFeatureItems:function(){var e=this.data,t=e.filterItems,s=e.selectItems,i=e.selectBarItems,a=e.selectedItems;s.forEach((function(e){e.subItems&&Array.isArray(e.subItems)&&e.subItems.forEach((function(e){e.active=!1}))})),c.forEach((function(e){a[e]=-1})),i[3].name="筛选",a.showStartTime="00:00",a.showEndTime="24:00",(t={}).showStartTime="00:00",t.showEndTime="24:00",this.setData({filterItems:t,selectItems:s,selectBarItems:i,selectedItems:a,filterCount:0,rangeValues:[1,49]}),this.rangeSlider._refresh(),this.toggleSelectBar(-1)},handleRestClick:function(){this.resetFeatureItems(),this.stats("b_movie_149pz9gc_mc");var e=this.data.selectedItems;this.noticeRefreshCinema(e)},confirmFeatureItems:function(){var e=this.data,t=e.selectedItems,s=e.filterItems,a=e.lastFilterItem,r=i({},t,s),n=!1;for(var c in this.setData({selectedItems:r}),s)if(s[c]!==a[c]){n=!0;break}this.toggleSelectBar(-1,!n),this.stats("b_movie_w90o60sd_mc",{custom:{item:s||{},start_time:s.showStartTime,end_time:s.showEndTime},type:""}),n&&this.noticeRefreshCinema(r)},onTapAreaTitle:function(e){var t=e.target.dataset.type,s=this.data,i=s.activeAreaFilter,a=s.brandAreaItems,r=s.selectedItems,n=("district"===t?r.areaId:r.stationId,"district"===t?r.districtId:r.lineId);i.type=t,i.subType="district"===t?"areaId":"stationId",a[t]&&a[t].subItems.forEach((function(e){e.id==n&&(i.subItems=e.subItems)}));var c;c="district"===t?"business":"subway",this.setData({activeAreaFilter:i}),this.stats("b_movie_hrrrei46_mc",{custom:{click_type:c}})},onTapFirstLVItems:function(e){var t=e.target.dataset,s=t.id,i=t.name,a=this.data,r=(a.selectBarItems,a.brandAreaItems),n=a.selectedItems,c=a.activeAreaFilter,m=a.cityName;if(void 0!==r[""+c.type]){s!==n[c.type+"Id"]&&(n[""+c.subType]=null),r[""+c.type].subItems.forEach((function(e){e.id==s&&(c.subItems=e.subItems||[],c.name=-1===s?(m||"")+"全城":i)})),n[c.type+"Id"]=s,this.setData({selectedItems:n,activeAreaFilter:c});var o;o="district"===c.type?"business":"subway",this.stats("b_movie_i90odwoq_mc",{custom:{click_type:o,id:s,name:i}})}},onTapSecondLVItems:function(e){var t=e.currentTarget.dataset,s=t.id,i=t.name,a=this.data,r=a.selectBarItems,n=a.selectedItems,c=a.activeAreaFilter,m=a.cityName,o="",l="";"district"===c.type?(n.areaId=s,o="business",l="districtId",n.lineId=-1,n.stationId=-1):(n.stationId=s,o="subway",l="lineId",n.areaId=-1,n.districtId=-1),r[0].name=-1===s?c.name||(m||"")+"全城":i,-1===n[l]&&-1===s&&(r[0].name=(m||"")+"全城"),this.setData({selectedItems:n,selectBarItems:r}),this.toggleSelectBar(-1,!0),this.noticeRefreshCinema(n),this.stats("b_movie_y8mdhmur_mc",{custom:{click_type:o,id:n[l],name:i,tab_id:s}})},getSelectItems:function(e){var t=this,s=r.$location,i=this.data,a=i.selectBarItems,n=i.cityId,c=i.cityName,m=s.city&&s.city.nm||"";return this.data.isAssignCity&&(m=c||s.city&&s.city.nm),a[0]&&a[0].name&&"全城"===a[0].name&&(a[0].name=(c||"")+"全城"),this.setData({cityName:m,selectBarItems:a}),r.request().get("/mmcs/cinema/item/movie/select.json").query({cityId:n||(s.city?s.city.id:1),channelId:r.channelId,movieId:e}).header("token",r.$user.token).host("api").ta().end().then((function(e){var s=t.data,i=s.filterItems,a=(s.selectedItems,!1),r=!1,n=[],c={};if(e.body&&e.body.success&&e.body.data){var m=e.body.data||{};(n=m.selectItems||[])&&0===n.length&&(r=!0),c=m.sort,0===Object.keys(i).length&&(a=!0),n.forEach((function(e){e.subItems&&e.subItems.length&&(e.subItems.length>6&&(e.showBtn=!0,e.toggle=!1),e.subItems.forEach((function(t){i[e.type]&&Array.isArray(i[e.type])&&i[e.type].includes(t.code)&&(t.active=!0,e.showBtn&&(e.toggle=!0))}))),a&&(i[e.type]=-1)})),t.setData({selectItems:n,sortItems:c,filterItems:i,featureEmpty:r}),t.initSortSelect()}else t.setData({selectItems:[],sortItems:{},filterItems:{},featureEmpty:!0});return n})).catch((function(e){t.setData({featureEmpty:!0}),t.reportError(e)}))},getBrandAreaItems:function(e){var t=this,s=e.location,i=e.movieId,a=e.showDate,n=this.data,c=n.cityId,m=n.cityName;s||(s=r.$location);var o=s.city&&s.city.nm||"";return this.data.isAssignCity&&(o=m||s.city&&s.city.nm),this.setData({cityName:o,reportCityId:c||(s.city?s.city.id:1)}),r.request().get("/mmcs/cinema/item/movie/area.json").query({cityId:c||(s.city?s.city.id:1),channelId:r.channelId,movieId:i,showDate:a}).header("token",r.$user.token).host("api").ta().end().then((function(e){if(200===e.statusCode&&e.body.success){var s=e.body.data;return s.district=s.businessDistrict,s.line=s.subway,t.setData({brandAreaItems:s}),t.initAreaSelect(),t.initBrandSelect(),s}t.setData({brandAreaItems:{}})})).catch((function(e){t.setData({brandAreaItems:{}}),t.reportError(e)}))},onTapSelectBar:function(e){var t=e.currentTarget.dataset.index,s=this.data.selectBarItems.findIndex((function(e){return e.isActive}));[0,3].includes(s)&&this.resetChecked(s),this.setSelectorHeight(),this.toggleSelectBar(t)},closeModal:function(){this.resetChecked(),this.toggleSelectBar(-2)},resetChecked:function(e){var t=this.data,s=t.lastFilterItem,i=t.lastFilterCount,a=t.selectBarItems,r=t.lastSelectItems,n=t.dateList,c=t.lastActiveAreaFilter,m=t.lastSelectedItems,o=void 0;if(e?o=e:a.forEach((function(e,t){e.isActive&&(o=t)})),3===o){a[3].name=i?"筛选 "+i:"筛选";var l=n.indexOf(s.showStartTime)+1,d=n.indexOf(s.showEndTime)+1;this.setData({filterItems:s,filterCount:i,selectItems:r,selectBarItems:a,rangeValues:[l,d]}),this.rangeSlider._refresh()}else 0===o&&this.setData({activeAreaFilter:c,selectedItems:m})},setSelectorHeight:function(){var e=r.systemInfoSync(),t=e.windowHeight,s=e.windowWidth,i=.63*t,a=.55*t,n=.54*t;this.setData({selectorHeight:i,featureInnerHeight:a,areaScrollerHeight:n,clienWidth:s,modalHeight:t})},toggleSelectBar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1,t=arguments[1],s=!1,r=void 0,n=void 0,c=this.data.selectBarItems.map((function(t,s){return s==e?t.isActive=!t.isActive:(!0===t.isActive&&(r=s),t.isActive=!1),t}));e>=0&&(r=e);var m=!!c.filter((function(e){return e.isActive})).length,o=this.data,l=o.filterItems,d=o.filterCount,h=o.selectItems,I=o.movieId,u={selectBarItems:c,showBgModal:m,filterItems:i({},l)};3===e?(h.forEach((function(e){if(e.subItems&&e.subItems.length){var t=!1;e.subItems.length>6&&e.subItems.forEach((function(e,s){!0===e.active&&s>5&&(t=!0)})),e.toggle=t}})),u.lastFilterItem=l,u.lastFilterCount=d,u.lastSelectItems=(0,a.cloneDeep)(h||[]),u.selectItems=h):0===e?this.initAreaSelect():2===e&&this.initBrandSelect(),-1!==e&&(s=!0),s=t||s,this.noticeToggle({showModal:m,index:e,isCancel:s}),this.setData(i({},u)),0===r?n="b_movie_7rv4fxhu_mc":1===r?n="b_movie_afa3l69u_mc":2===r?n="b_movie_4xnqhfo8_mc":3===r&&(n="b_movie_oisphu1n_mc"),this.stats(n,{movie_id:I,type:m?1:2})},onItemToggle:function(e){var t=e.currentTarget.dataset.type,s=this.data.selectItems,i=2;for(var a in s)s[a].type===t&&(s[a].toggle=!s[a].toggle,s[a].toggle&&(i=1));this.setData({selectItems:s}),this.stats("b_movie_wzhpe3sp_mc",{type:t,custom:{click_type:i}})},doNothing:function(){},onRangeChange:function(e){var t=this.data.filterItems,s=e.detail,a=s.startTime,r=s.endTime,n=s.rangeValues;t=i({},t,{showStartTime:a||"",showEndTime:r||""}),this.setData({filterItems:t,rangeValues:n})},onRangeChangeEnd:function(e){var t=this.data,s=t.filterItems,a=t.selectBarItems,r=e.detail,n=r.startTime,c=r.endTime,m=r.rangeValues;s=i({},s,{showStartTime:n||"",showEndTime:c||""});var o=this.getFilterCount(s);a[3].name=o?"筛选 "+o:"筛选",this.setData({filterItems:s,filterCount:o,selectBarItems:a,rangeValues:m}),this.stats("b_movie_qen5pcja_mc",{custom:{start_time:n,end_time:c}})},getFilterCount:function(e){var t=0;for(var s in e)e[s]&&Array.isArray(e[s])&&(t+=e[s].length);return(e.showStartTime&&"00:00"!==e.showStartTime||e.showEndTime&&"24:00"!==e.showEndTime)&&(t+=1),t},initAreaSelect:function(){var e=this.data,t=e.activeAreaFilter,s=e.selectedItems,r=e.brandAreaItems,n=e.cityName,c=e.selectBarItems,m=t.type,o=s.districtId,l=s.areaId,d=s.lineId,h=s.stationId,I=[],u=!1,f=!1,y=!1,v=!1;if("district"===m){var g=r.businessDistrict&&r.businessDistrict.subItems&&r.businessDistrict.subItems.find((function(e){return e.id===o}));g?(u=!0,(I=g.subItems||[]).forEach((function(e){e.id===l&&(f=!0)})),f||(c[0].name=g.name)):(u=!1,f=!1)}else if("line"===m){var b=r.subway&&r.subway.subItems&&r.subway.subItems.find((function(e){return e.id===d}));b?(y=!0,(I=b.subItems||[]).forEach((function(e){e.id===h&&(v=!0)})),v||(c[0].name=b.name)):(y=!1,v=!1)}t.subItems=I,l=f?l:-1,d=y?d:-1,h=v?h:-1,-1===(o=u?o:-1)&&-1===d&&(c[0].name=(n||"")+"全城");var p=i({},s,{districtId:o,areaId:l,lineId:d,stationId:h});this.setData({selectBarItems:c,activeAreaFilter:t,selectedItems:p,lastActiveAreaFilter:(0,a.cloneDeep)(t||{}),lastSelectedItems:(0,a.cloneDeep)(p||{})})},initBrandSelect:function(){var e=this.data,t=e.selectedItems,s=e.brandAreaItems,a=e.selectBarItems,r=s.brand,n=t.brandId;if(-1!==n){var c=r.subItems.find((function(e){return e.id===n}));c?(a[2].name=c.name,this.setData({selectBarItems:a})):(n=-1,a[2].name="品牌",this.setData({selectBarItems:a,selectedItems:i({},t,{brandId:n})}))}},initSortSelect:function(){var e=this.data,t=e.selectedItems,s=e.selectBarItems,i=t.sort,a="推荐排序";"distance"===i?a="距离优先":"price"===i&&(a="低价优先"),s[1].name=a,this.setData({selectBarItems:s})},setSelectedItemEmpty:function(){this.setData({brandAreaItems:{},selectItems:[],sortItems:{},filterItems:{},featureEmpty:!0})},handleCityChange:function(e){r.emit("clickSwitch"),this.onTapNavi(e)},noticeRefreshCinema:function(e){this.triggerEvent("refreshCinemas",e)},noticeToggle:function(e){this.triggerEvent("toggle",e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/new-select-bar/_index.js'});require("pages/cinemasub/components/new-select-bar/_index.js");$gwx28_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_7 || [];
function gz$gwx28_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'couponsBottomModal'])
Z([3,'doNothing'])
Z([a,[3,'bottom-modal value '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'is-phone-x'],[1,'']]])
Z([3,'body'])
Z([3,'couponScroll'])
Z([3,'scroll-container'])
Z([3,'true'])
Z([[2,'>'],[[6],[[7],[3,'adData']],[3,'length']],[1,0]])
Z(z[8])
Z([[7],[3,'couponsData']])
Z([3,'index'])
Z([3,'gotoCouponDetail'])
Z([3,'available-codes-container coupons-scroll-view scroll-view-stats'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'b_movie_bwx0t0ik_mv'])
Z([a,[3,'coupon-'],[[6],[[7],[3,'item']],[3,'batchId']],[3,'-'],z[14]])
Z([[9],[[9],[[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'status',[1,1]]],[[8],'type',[[6],[[7],[3,'item']],[3,'type']]]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[9],[[8],'couponId',[[6],[[7],[3,'item']],[3,'batchId']]],[[8],'amount',[[6],[[7],[3,'item']],[3,'codeValueDesc']]]]]])
Z([3,'coupon-container'])
Z([3,'coupon-block'])
Z([3,'coupon-first-row price-container info-container'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,5]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'labelType']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'couponTag']]]])
Z([[6],[[7],[3,'item']],[3,'showRules']])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_7=true;
var x=['./pages/cinemasub/components/newCouponsModal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_7_1()
var e4F=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1],[],e,s,gg)
var b5F=_mz(z,'view',['catchtouchmove',2,'class',1,'slot',2],[],e,s,gg)
var o6F=_mz(z,'scroll-view',['bindscroll',5,'class',1,'scrollY',2],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,8,e,s,gg)){x7F.wxVkey=1
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,9,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(o6F,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_mz(z,'view',['bindtap',12,'class',1,'data-index',2,'data-item',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],oBG,hAG,gg)
var aFG=_n('view')
_rz(z,aFG,'class',19,oBG,hAG,gg)
var bIG=_n('view')
_rz(z,bIG,'class',20,oBG,hAG,gg)
var xKG=_n('view')
_rz(z,xKG,'class',21,oBG,hAG,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,22,oBG,hAG,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(xKG,fMG)
if(_oz(z,23,oBG,hAG,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
if(_oz(z,24,oBG,hAG,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(xKG,hOG)
if(_oz(z,25,oBG,hAG,gg)){hOG.wxVkey=1
}
oLG.wxXCkey=1
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(bIG,xKG)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,26,oBG,hAG,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
_(aFG,bIG)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,27,oBG,hAG,gg)){tGG.wxVkey=1
}
var eHG=_v()
_(aFG,eHG)
if(_oz(z,28,oBG,hAG,gg)){eHG.wxVkey=1
}
tGG.wxXCkey=1
eHG.wxXCkey=1
_(lEG,aFG)
_(cCG,lEG)
return cCG
}
f9F.wxXCkey=2
_2z(z,10,c0F,e,s,gg,f9F,'item','index','index')
x7F.wxXCkey=1
o8F.wxXCkey=1
_(b5F,o6F)
_(e4F,b5F)
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/newCouponsModal/_index.wxml'] = [$gwx28_XC_7, './pages/cinemasub/components/newCouponsModal/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/newCouponsModal/_index.wxml'] = $gwx28_XC_7( './pages/cinemasub/components/newCouponsModal/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/newCouponsModal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/newCouponsModal/_index.js";define("pages/cinemasub/components/newCouponsModal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=require("../../../../constant/myt"),i=getApp(),o=i.require("scripts/utils").debounce;i.MovieComponent({properties:{ads:{type:Array,value:[]},availableCodes:{type:Array,value:[]},movieId:{type:Number,value:0}},data:{adData:[],couponsData:[],isIphoneX:i.isIphoneX,cityId:i.getPropSafely("$location.city.id",i,0),statsMap:[],showRules:!1},methods:{show:function(){this.initData(),this.selectComponent("#couponsBottomModal").showModal(),this.couponViewReport=o(this.couponViewReport.bind(this),500),this.couponViewReport(),this.stats("view","b_movie_9daass5d_mv")},onMaskTap:function(){this.stats("b_movie_0xh4myrl_mc"),this.clearCountDown()},hide:function(){this.clearCountDown()},initData:function(){var t=this,e=this.data,i=e.availableCodes,o=e.ads;if(i&&i.length>0){var a=i.map((function(e){e.valueIsLong=t.getValueLengthState(e.codeValueDesc,"codeValueDesc"),e.priceLimitDescIsLong=t.getValueLengthState(e.priceLimitDesc,"priceLimitDesc");var i=e.endTimeInfo;if([1,2].includes(i.endTimeType))e.endTimeStr=i.endTimeDesc;else if(3===i.endTimeType){var o=e.endTime-Date.now();if(o<864e5&&o>432e5)e.endTimeStr="今天到期";else if(o<432e5&&o>36e5){var a=t.getEndTimeStr(o,!0).str;e.endTimeStr=a}else if(o<36e5&&o>0){var n=t.getEndTimeStr(o).str;e.endTimeStr=n}else{var s=t.getEndTimeStr(0).str;e.endTimeStr=s}}return e}));this.setData({couponsData:a}),this.startCountDown()}if(o&&o.length>0){var n=o;o.length>3&&(n=o.slice(0,3)),this.setData({adData:n})}},startCountDown:function(){var t=this.data.couponsData;if(t&&t.length>0)for(var e=0;e<t.length;++e){if(3===t[e].endTimeInfo.endTimeType){var i=t[e].endTime-Date.now();if(i<0)break;i<432e5&&i>36e5?this.countDown(e,i,6e4,!0):i<36e5&&this.countDown(e,i,1e3)}}},clearCountDown:function(){var t=this.data.couponsData;t&&t.length>0&&(t.forEach((function(t){t.timer&&(clearInterval(t.timer),t.timer=null)})),this.setData({couponsData:t}))},getValueLengthState:function(t,e){var i=!1;return t.toString().length>{codeValueDesc:3,priceLimitDesc:9}[e]&&(i=!0),i},gotoBannerCoupon:function(t){var o=t.currentTarget.dataset.item;e.props.stats(e.mge_bid,{positionId:o.positionId,ad_id:o.adId,materialId:o.materialId,ci:this.data.cityId,movie_id:this.data.movieId}),i.goto(o.link)},gotoCouponDetail:function(e){var o=e.currentTarget.dataset,a=o.item,n=o.index,s=a.couponDetailUrl+"&utm_source=1";this.setTag("movie",t({},"c_mini_cinema_movie",{bid:"b_movie_cgqjmmoz_mc",movie_id:this.data.movieId,type:a.type,index:n,couponId:a.batchId,amount:a.codeValueDesc,status:1})),this.stats("b_movie_cgqjmmoz_mc",{movie_id:this.data.movieId,type:a.type,index:n,custom:{couponId:a.batchId,amount:a.codeValueDesc}}),i.goto(s)},gotoUseCoupon:function(e){var o=e.currentTarget.dataset,a=o.item,n=o.index,s=a.toUseUrl;-1===s.indexOf("movieId")&&(s=s+(-1===s.indexOf("?")?"?":"&")+"movieId="+this.data.movieId),this.setTag("movie",t({},"c_mini_cinema_movie",{bid:"b_movie_7wp8osw3_mc",movie_id:this.data.movieId,type:a.type,index:n,couponId:a.batchId,amount:a.codeValueDesc,status:1})),this.stats("b_movie_7wp8osw3_mc",{movie_id:this.data.movieId,type:a.type,index:n,custom:{couponId:a.batchId,amount:a.codeValueDesc}}),i.goto(s)},couponScroll:function(t){this.couponViewReport()},couponViewReport:function(){var t=this;wx.createSelectorQuery().in(this).selectAll(".coupons-scroll-view").boundingClientRect().exec((function(e){if(!e[0])return!1;var o=i.systemInfoSync(),a=o.windowWidth,n=o.windowHeight;e[0].forEach((function(e,i){var o=e.dataset,s=o.view_bid,c=o.view_lab,r=o.val_lab,d=o.view_key,u=t.data.statsMap,m=e.width>0&&e.height>0,l=(e.left+e.right)/2,h=(e.top+e.bottom)/2;s&&(l>=0&&l<=a&&h>=0&&h<=n)&&m&&!u[d||i]&&(t.stats("view",s,c||r),u[d||i]=!0,t.setData({statsMap:u}))}))}))},closeBottomModal:function(){this.selectComponent("#couponsBottomModal").hideModal(),this.clearCountDown()},couponLimit:function(t){var e=t.currentTarget.dataset.index,i=this.data.couponsData;i[e]&&(i[e].showRules=!i[e].showRules,this.stats("b_movie_6q2h1ih0_mc",{custom:{click_type:!i[e].showRules}})),this.setData({couponsData:i})},countDown:function(t,e,i,o){var a=this,n=t,s=e,c=0,r=Date.now(),d=this.data.couponsData,u=this.getEndTimeStr(s,o),m=u.minute,l=u.second,h=i;o&&(h=m>0?i+1e3*l:1e3*l,s-=1e3*l),d[n].timer=setTimeout((function t(){c++;var e=Date.now(),u=i-(e-(r+c*i)),m=a.getEndTimeStr(s,o),l=m.isMinuteCountDown,h=m.str,p=m.end;if(o&&!l)return clearInterval(d[n].timer),s-=1e3,void(d[n].timer=a.countDown(n,s,1e3));d[n].endTimeStr=h,a.setData({couponsData:d}),p||(d[n].timer=setTimeout(t,u)),s-=i}),h)},getEndTimeStr:function(t,e){var i=Math.floor(t/60/60/1e3),o=Math.floor(t/60/1e3%60),a=Math.floor(t/1e3%60);return{isMinuteCountDown:i>0&&o>0,end:0===i&&0===o&&0===a,str:e?i+"小时"+o+"分钟后过期":o+"分钟"+a+"秒后过期",hour:i,minute:o,second:a}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/newCouponsModal/_index.js'});require("pages/cinemasub/components/newCouponsModal/_index.js");$gwx28_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_8 || [];
function gz$gwx28_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'priceData']],[3,'reduceMoneyContent']])
Z([[7],[3,'showDetailModal']])
Z([3,'hidePriceInfoModal'])
Z([3,'doNothing'])
Z([3,'popup-mask'])
Z([3,'clickDetailModalContent'])
Z([3,'reduce-money-detail-modal'])
Z([[7],[3,'detailModalStyle']])
Z([[2,'==='],[[7],[3,'position']],[1,'bottom']])
Z([3,'reduce-money-detail-content'])
Z([[6],[[7],[3,'priceData']],[3,'baseSellPriceContent']])
Z([[7],[3,'showSplitLine']])
Z([[2,'&&'],[[7],[3,'discountDetailList']],[[6],[[7],[3,'discountDetailList']],[3,'length']]])
Z([[2,'==='],[[7],[3,'position']],[1,'top']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_8=true;
var x=['./pages/cinemasub/components/popupcouponprice/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_8_1()
var cQG=_v()
_(r,cQG)
if(_oz(z,0,e,s,gg)){cQG.wxVkey=1
var oRG=_v()
_(cQG,oRG)
if(_oz(z,1,e,s,gg)){oRG.wxVkey=1
var lSG=_mz(z,'view',['catchtap',2,'catchtouchmove',1,'class',2],[],e,s,gg)
var aTG=_mz(z,'view',['catchtap',5,'class',1,'style',2],[],e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,8,e,s,gg)){tUG.wxVkey=1
}
var bWG=_n('view')
_rz(z,bWG,'class',9,e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,10,e,s,gg)){oXG.wxVkey=1
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,11,e,s,gg)){xYG.wxVkey=1
}
var oZG=_v()
_(bWG,oZG)
if(_oz(z,12,e,s,gg)){oZG.wxVkey=1
}
oXG.wxXCkey=1
xYG.wxXCkey=1
oZG.wxXCkey=1
_(aTG,bWG)
var eVG=_v()
_(aTG,eVG)
if(_oz(z,13,e,s,gg)){eVG.wxVkey=1
}
tUG.wxXCkey=1
eVG.wxXCkey=1
_(lSG,aTG)
_(oRG,lSG)
}
oRG.wxXCkey=1
}
cQG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/popupcouponprice/_index.wxml'] = [$gwx28_XC_8, './pages/cinemasub/components/popupcouponprice/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/popupcouponprice/_index.wxml'] = $gwx28_XC_8( './pages/cinemasub/components/popupcouponprice/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/popupcouponprice/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/popupcouponprice/_index.js";define("pages/cinemasub/components/popupcouponprice/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t};getApp().MovieComponent({externalClasses:["custom-price-detail-class"],properties:{priceData:{type:Object,value:{baseSellPriceContent:String,baseSellPrice:String,reduceMoneyContent:String,discountDetails:Array},observer:function(t){}},cinemaId:{type:Number,observer:function(t){}},movieId:{type:Number,observer:function(t){}}},data:{showDetailModal:!1,detailModalStyle:"",position:"",arrowRight:"",showSplitLine:!0,discountDetailList:[]},methods:{doNothing:function(){},hidePriceInfoModal:function(){this.setData({showDetailModal:!1,detailModalStyle:""})},repatorShowPriceModalMv:function(){try{var t=this.properties,e=t.cinemaId,i=t.movieId;this.stats("view","b_movie_aq6y83qe_mv",{cinemaid:e,custom:{releated_movie_id:i}})}catch(t){}},repatorClickPriceTextMc:function(){try{var t=this.properties,e=t.cinemaId,i=t.movieId;this.stats("b_movie_o55p1ged_mc",{cinemaid:e,custom:{releated_movie_id:i}})}catch(t){}},repatorClickPriceModalMc:function(){try{var t=this.properties,e=t.cinemaId,i=t.movieId;this.stats("b_movie_aq6y83qe_mc",{cinemaid:e,custom:{releated_movie_id:i}})}catch(t){}},clickDetailModalContent:function(){this.repatorClickPriceModalMc(),this.hidePriceInfoModal()},showPriceInfoModal:function(){var e=this;this.repatorClickPriceTextMc(),this.repatorShowPriceModalMv();var i=this.properties.priceData,o=(void 0===i?{}:i)||{},r=o.baseSellPriceContent,a=void 0===r?"":r,n=o.discountDetails,c=void 0===n?[]:n,s=a&&c.length,l=c.map((function(e,i){return t({},e,{key:Math.floor(1e4*Math.random())+"-"+i})}));this.setData({showSplitLine:Boolean(s),discountDetailList:l,showDetailModal:!0});var d=wx.getSystemInfoSync(),p=d.windowHeight,h=d.windowWidth,u=wx.createSelectorQuery().in(this);u.select(".popup-coupon-price-wrap .reduce-price-icon").boundingClientRect(),u.select(".popup-coupon-price-wrap .reduce-money-detail-modal").boundingClientRect(),u.exec((function(t){var i=t[0],o=t[1],r=i.bottom,a=i.height,n=i.right,c=i.width,s=o.height,l=p-r,u=c/2-4+10,m=h/750;l>s+3.5+(d.screenHeight-d.safeArea.bottom)?e.setData({detailModalStyle:"\n                    top: "+(r+3.5)/m+"rpx;\n                    right: "+(h-n-10)/m+"rpx;\n                    opacity: 1;\n                  ",position:"bottom",arrowRight:u/m+"rpx"}):e.setData({detailModalStyle:"\n                    bottom: "+(l+a+3.5)/m+"rpx;\n                    right: "+(h-n-10)/m+"rpx;\n                    opacity: 1;\n                   ",position:"top",arrowRight:u/m+"rpx"})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/popupcouponprice/_index.js'});require("pages/cinemasub/components/popupcouponprice/_index.js");$gwx28_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_9 || [];
function gz$gwx28_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'range-slider'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'rpx;height:'],[[7],[3,'height']],[3,'rpx']])
Z([3,'_onBlockTouchEnd'])
Z([3,'_onBlockTouchMove'])
Z([3,'_onBlockTouchStart'])
Z([3,'block'])
Z([[7],[3,'minBlockLeft']])
Z([3,'minBlock'])
Z([3,'block-min'])
Z([a,z[1][1],[[7],[3,'blockSize']],z[1][3],[[7],[3,'blockSize']],[3,'rpx;margin-left:'],z[6],z[1][5]])
Z(z[7])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[7],[3,'maxBlockLeft']])
Z([3,'maxBlock'])
Z([3,'block-max'])
Z([a,z[1][1],z[9][2],z[1][3],z[9][2],z[9][5],z[15],z[1][5]])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_9=true;
var x=['./pages/cinemasub/components/range-slider/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_9_1()
var c2G=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h3G=_mz(z,'view',['catch:touchend',2,'catch:touchmove',1,'catch:touchstart',2,'class',3,'data-left',4,'data-tag',5,'id',6,'style',7],[],e,s,gg)
var o4G=_n('slot')
_rz(z,o4G,'name',10,e,s,gg)
_(h3G,o4G)
_(c2G,h3G)
var c5G=_mz(z,'view',['catch:touchend',11,'catch:touchmove',1,'catch:touchstart',2,'class',3,'data-left',4,'data-tag',5,'id',6,'style',7],[],e,s,gg)
var o6G=_n('slot')
_rz(z,o6G,'name',19,e,s,gg)
_(c5G,o6G)
_(c2G,c5G)
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/range-slider/_index.wxml'] = [$gwx28_XC_9, './pages/cinemasub/components/range-slider/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/range-slider/_index.wxml'] = $gwx28_XC_9( './pages/cinemasub/components/range-slider/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/range-slider/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/range-slider/_index.js";define("pages/cinemasub/components/range-slider/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../scripts/utils"),a=(e=t)&&e.__esModule?e:{default:e},i=getApp(),r=wx.getSystemInfoSync().windowWidth;i.MovieComponent({properties:{width:{type:Number,value:750,observer:function(e,t,a){e!=this.data.width&&this._refresh()}},height:{type:Number,value:100},blockSize:{type:Number,value:50,observer:function(e,t,a){e!=this.data.blockSize&&this._refresh()}},barHeight:{type:Number,value:4},backgroundColor:{type:String,value:"#e8e8e8"},activeColor:{type:String,value:"#f03d37"},min:{type:Number,value:0,observer:function(e,t,a){e!=this.data.min&&this._refresh()}},max:{type:Number,value:100,observer:function(e,t,a){e!=this.data.max&&this._refresh()}},values:{type:Object,value:[1,49],observer:function(e,t,a){var i=this,r=i.data.values;i._isValuesValid(e)&&i._isValuesValid(r)&&(e[0]==r[0]&&e[1]==r[1]||i._refresh())}}},data:{MAX_LENGTH:718,minBlockLeft:0,maxBlockLeft:718,progressBarLeft:0,progressBarWidth:718,showBubble:!1,bubbleBtn:null,dateList:["00:00","00:30","01:00","01:30","02:00","02:30","03:00","03:30","04:00","04:30","05:00","05:30","06:00","06:30","07:00","07:30","08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00","22:30","23:00","23:30","24:00"],startTime:"00:00",endTime:"24:00",range:48,space:null},ready:function(){this._refresh(),this._onBlockTouchMove=a.default.throttle(this._onBlockTouchMove.bind(this),40)},options:{multipleSlots:!0},methods:{_pxToRpx:function(e){return 750*e/r},_onBlockTouchStart:function(e){this._blockDownX=e.changedTouches[0].pageX,this._blockLeft=e.target.dataset.left,this._curBlock=e.target.dataset.tag,this.setData({showBubble:"minBlock"===this._curBlock?"left":"right"})},_onBlockTouchMove:function(e){var t=this,a=t._calculateValues(e);t._refreshProgressBar(a[2],a[3]),t._refreshBlock(a[2],a[3]);var i=this._refreshBubble(a[0],a[1]),r={startTime:i.startTime,endTime:i.endTime,rangeValues:[a[0],a[1]]};t.triggerEvent("rangechange",r)},_onBlockTouchEnd:function(e){var t=this,a=t._calculateValues(e);t._refreshProgressBar(a[2],a[3]),t._refreshBlock(a[2],a[3]);var i=this._refreshBubble(a[0],a[1]),r={startTime:i.startTime,endTime:i.endTime,rangeValues:[a[0],a[1]]};this.setData({showBubble:!1}),t.triggerEvent("rangechangeEnd",r,{})},_isValuesValid:function(e){return null!=e&&null!=e&&2==e.length},_calculateValues:function(e){var t=this.data,a=t.blockSize,i=t.space,r=t.max,s=t.min,n=t.minBlockLeft,o=t.maxBlockLeft,h=t.MAX_LENGTH,l=t.values,c=!1,u=!1,m=l[0],f=l[1],d=e.changedTouches[0].pageX-this._blockDownX,_=this._blockLeft+this._pxToRpx(d),b=n,v=o;_=Math.max(0,_),_=Math.min(_,h);var g=n+.62*a;return"minBlock"==this._curBlock?((g=(n=_)+.62*a)>=o&&(n=o-.62*a,c=!0),b=Math.min(n,o),m=g/i-.62*a/i,c&&(m=f)):((o=_)-.62*a<=n&&(o=n+.62*a,u=!0),f=((v=Math.max(n,o))-.62*a)/i,u&&(f=m)),[m=Math.min(r,m),f=Math.max(s,f),b,v]},_calculateBlockLeft:function(e,t){var a=this.data.blockSize,i=this.data.max-this.data.min,r=(e-this.data.min)/i*this.data.MAX_LENGTH,s=(t-this.data.min)/i*this.data.MAX_LENGTH;return e===t&&(e===this.data.min?s+=.62*a:r-=.62*a),[r,s]},_refreshProgressBar:function(e,t){var a=this.data.blockSize;this.setData({progressBarLeft:e+a/2,progressBarWidth:Math.abs(t-e)})},_refreshBlock:function(e,t){this.setData({minBlockLeft:e,maxBlockLeft:t})},_refreshBubble:function(e,t){var a=this.data,i=a.dateList,r=a.max,s=a.min;e=Math.round(e),t=Math.round(t);var n=i[Math.max(s-1,e-1)]||"",o=i[Math.min(t-1,r-1)]||"";return this.setData({startTime:n,endTime:o}),{startTime:n,endTime:o}},_refresh:function(){var e=this,t=e.data.width-e.data.blockSize,a=this.data.max-this.data.min,i=(t-.75*this.data.blockSize)/a;e.setData({MAX_LENGTH:t,maxBlockLeft:t,progressBarWidth:t,space:i,range:a});var r=e.data.values;if(e._isValuesValid(r)){r[0]=Math.max(e.data.min,r[0]),r[0]=Math.min(r[0],e.data.max),r[1]=Math.max(e.data.min,r[1]),r[1]=Math.min(r[1],e.data.max);var s=e._calculateBlockLeft(r[0],r[1]);e._refreshProgressBar(s[0],s[1]),e._refreshBlock(s[0],s[1]),this._refreshBubble(r[0],r[1])}},_onTapBar:function(e){var t=this,a=e.touches[0];Promise.all([this.promiseifyGetDomInfo("#block-min"),this.promiseifyGetDomInfo("#block-max")]).then((function(e){var i=e[0].left,r=e[0].right,s=e[1].left,n=a.pageX,o=void 0,h=void 0,l=n-i,c=n-s,u=n-r,m=Math.abs(l),f=Math.abs(c);i<=n&&s>=n&&(m=Math.abs(u)),m<f?(o="min",h=l):(o="max",h=c);var d=t._calculateClickValues(o,h);t._refreshProgressBar(d[2],d[3]),t._refreshBlock(d[2],d[3]);var _=t._refreshBubble(d[0],d[1]),b={startTime:_.startTime,endTime:_.endTime,rangeValues:[d[0],d[1]]};t.triggerEvent("rangechangeEnd",b)}))},promiseifyGetDomInfo:function(e){var t=this;return new Promise((function(a,i){wx.createSelectorQuery().in(t).select(e).boundingClientRect((function(e){e?a(e):i(null)})).exec()}))},_calculateClickValues:function(e,t){var a=this.data,i=a.minBlockLeft,r=a.maxBlockLeft,s=a.min,n=a.max,o=a.MAX_LENGTH,h=a.blockSize,l=n-s,c=i,u=r;return"min"===e?(c=i+this._pxToRpx(t)-h/2,c=Math.max(c,0)):(u=r+this._pxToRpx(t)-h/2,u=Math.min(u,o)),[c/o*l+s,Math.min(u/o*l+s,n),c,u]},doNothing:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/range-slider/_index.js'});require("pages/cinemasub/components/range-slider/_index.js");$gwx28_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_10 || [];
function gz$gwx28_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doNothing'])
Z([3,'select-bar border-1px-t'])
Z([3,'select-body'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,0]],[3,'isActive']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'selectorHeight',[[7],[3,'selectorHeight']]]],[[8],'cinemaNoticeShow',[[7],[3,'cinemaNoticeShow']]]],[[8],'releaseNoticeShow',[[7],[3,'releaseNoticeShow']]]])
Z([3,'area-selector'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,1]],[3,'isActive']]]],[[8],'subItems',[[6],[[6],[[7],[3,'selectItems']],[3,'brand']],[3,'subItems']]]],[[8],'selected',[[6],[[7],[3,'selectedItems']],[3,'brandId']]]],[[8],'selectorHeight',[[7],[3,'selectorHeight']]]],[[8],'cinemaNoticeShow',[[7],[3,'cinemaNoticeShow']]]],[[8],'releaseNoticeShow',[[7],[3,'releaseNoticeShow']]]])
Z([3,'brand-selector'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,2]],[3,'isActive']]]],[[8],'serviceItems',[[6],[[6],[[7],[3,'selectItems']],[3,'service']],[3,'subItems']]]],[[8],'hallItems',[[6],[[6],[[7],[3,'selectItems']],[3,'hallType']],[3,'subItems']]]],[[8],'selectedService',[[6],[[7],[3,'filterItems']],[3,'serviceId']]]],[[8],'selectedHall',[[6],[[7],[3,'filterItems']],[3,'hallTypeId']]]],[[8],'languageItems',[[6],[[6],[[7],[3,'selectItems']],[3,'language']],[3,'subItems']]]],[[8],'dimItems',[[6],[[6],[[7],[3,'selectItems']],[3,'dim']],[3,'subItems']]]],[[8],'selectedLanguage',[[6],[[7],[3,'filterItems']],[3,'languageId']]]],[[8],'selectedDim',[[6],[[7],[3,'filterItems']],[3,'dimId']]]],[[8],'selectorHeight',[[7],[3,'selectorHeight']]]],[[8],'cinemaNoticeShow',[[7],[3,'cinemaNoticeShow']]]],[[8],'releaseNoticeShow',[[7],[3,'releaseNoticeShow']]]],[[8],'clienWidth',[[7],[3,'clienWidth']]]],[[8],'filterItems',[[7],[3,'filterItems']]]])
Z([3,'feature-selector'])
Z(z[6])
Z(z[8])
Z([3,'feature-scroll'])
Z([a,[3,'height: '],[[7],[3,'selectorHeight']],[3,'rpx']])
Z([[2,'&&'],[[7],[3,'serviceItems']],[[2,'>'],[[6],[[7],[3,'serviceItems']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[7],[3,'languageItems']],[[2,'>'],[[6],[[7],[3,'languageItems']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[7],[3,'dimItems']],[[2,'>'],[[6],[[7],[3,'dimItems']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[7],[3,'hallItems']],[[2,'>'],[[6],[[7],[3,'hallItems']],[3,'length']],[1,1]]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_10=true;
var x=['./pages/cinemasub/components/select-bar/_index.wxml'];d_[x[0]]={}
d_[x[0]]["brand-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var b=x[0]+':brand-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["feature-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var b=x[0]+':feature-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['scrollY',-1,'class',11,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,15,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,16,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["area-selector"]=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var b=x[0]+':area-selector'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/components/select-bar/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var a8G=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var t9G=_n('view')
_rz(z,t9G,'class',2,e,s,gg)
var e0G=_v()
_(t9G,e0G)
var bAH=_oz(z,4,e,s,gg)
var oBH=_gd(x[0],bAH,e_,d_)
if(oBH){
var xCH=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
e0G.wxXCkey=3
oBH(xCH,xCH,e0G,gg)
gg.f=cur_globalf
}
else _w(bAH,x[0],1,671)
var oDH=_v()
_(t9G,oDH)
var fEH=_oz(z,6,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],1,859)
var oHH=_v()
_(t9G,oHH)
var cIH=_oz(z,8,e,s,gg)
var oJH=_gd(x[0],cIH,e_,d_)
if(oJH){
var lKH=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oHH.wxXCkey=3
oJH(lKH,lKH,oHH,gg)
gg.f=cur_globalf
}
else _w(cIH,x[0],1,1073)
_(a8G,t9G)
_(r,a8G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/select-bar/_index.wxml'] = [$gwx28_XC_10, './pages/cinemasub/components/select-bar/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/select-bar/_index.wxml'] = $gwx28_XC_10( './pages/cinemasub/components/select-bar/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/select-bar/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/select-bar/_index.js";define("pages/cinemasub/components/select-bar/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},t=getApp();t.MovieComponent({properties:{showCouponModal:{type:Boolean,value:!1},AdBanner:{type:Object,value:{}},cinemasLength:{type:Number,value:0}},data:{showBgModal:!1,selectItems:{},selectedItems:{brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,hallTypeId:"all",serviceId:-1,languageId:"all",dimId:"all"},filterItems:{hallTypeId:"all",serviceId:-1,languageId:"all",dimId:"all"},selectBarItems:[{type:"area",name:"全城",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"筛选",isActive:!1}],activeAreaFilter:{type:"district",subType:"areaId",subItems:[]}},methods:{resetSelectedItems:function(){this.setData({selectedItems:{brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,hallTypeId:"all",serviceId:-1,languageId:"all",dimId:"all"},filterItems:{hallTypeId:"all",serviceId:-1,languageId:"all",dimId:"all"},activeAreaFilter:{type:"district",subType:"areaId",subItems:[]},selectBarItems:[{type:"area",name:"全城",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"筛选",isActive:!1}]})},onTapBrandItem:function(e){var a=e.currentTarget.dataset,s=a.id,i=a.name,r=this.data,n=r.selectedItems,c=r.selectBarItems;c[1].name=-1===s?"品牌":i,n.brandId=s,this.setData({selectedItems:n,selectBarItems:c}),this.toggleSelectBar(),t.emit("refreshCinemas",n),this.stats("b_movie_tg0fmgac_mc",{content:i,id:s})},onTapServiceItem:function(e){var t=e.currentTarget.dataset,a=t.id,s=t.name,i=this.data.filterItems;i.serviceId=a===i.serviceId?-1:a,this.setData({filterItems:i}),this.stats("b_movie_x09gje5a_mc",{type:"service",custom:{content:s,id:a}})},onTapLanguageItem:function(e){var t=e.currentTarget.dataset,a=t.code,s=t.name,i=this.data.filterItems;i.languageId=a===i.languageId?"all":a,this.setData({filterItems:i}),this.stats("b_movie_x09gje5a_mc",{type:"service",custom:{content:s,id:a}})},onTapVersionItem:function(e){var t=e.currentTarget.dataset,a=t.code,s=t.name,i=this.data.filterItems;i.dimId=a===i.dimId?"all":a,this.setData({filterItems:i}),this.stats("b_movie_x09gje5a_mc",{type:"service",custom:{content:s,id:a}})},onTapHallTypeItem:function(e){var t=e.currentTarget.dataset,a=t.code,s=t.name,i=this.data.filterItems;i.hallTypeId=a===i.hallTypeId?"all":a,this.setData({filterItems:i}),this.stats("b_movie_x09gje5a_mc",{type:"special",custom:{content:s,id:a}})},resetFeatureItems:function(){var e=this.data.filterItems;Object.keys(e).forEach((function(t){return e[t]="serviceId"===t?-1:"all"})),this.setData({filterItems:e}),this.stats("b_movie_o6ds4e92_mc")},confirmFeatureItems:function(a){var s=this.data,i=s.selectBarItems,r=s.selectedItems,n=s.filterItems,c=r.dimId,l=r.hallTypeId,d=r.languageId,m=r.serviceId,o=n.dimId,I=n.hallTypeId,h=n.languageId,u=n.serviceId,g=e({},r,n),v=this.getFilterText();i.forEach((function(e){"feature"===e.type&&(e.name=v)})),this.setData({selectedItems:g}),this.toggleSelectBar(),this.stats("b_movie_r3qmcmtk_mc",{custom:{service_type:r.serviceId,hall_type:r.hallType,edition_type:""}}),"trigger"!==a&&c===o&&l===I&&d===h&&m===u||t.emit("refreshCinemas",g)},onTapAreaTitle:function(e){var t=e.target.dataset.type,a=this.data,s=a.activeAreaFilter,i=a.selectItems,r=a.selectedItems,n=("district"===t?r.areaId:r.stationId,"district"===t?r.districtId:r.lineId);s.type=t,s.subType="district"===t?"areaId":"stationId",i[t]&&i[t].subItems.forEach((function(e){e.id==n&&(s.subItems=e.subItems)})),this.setData({activeAreaFilter:s})},onTapFirstLVItems:function(e){var t=e.target.dataset,a=t.id,s=t.name,i=this.data,r=i.selectBarItems,n=i.selectItems,c=i.selectedItems,l=i.activeAreaFilter;if(void 0!==n[""+l.type]){n[""+l.type].subItems.forEach((function(e){e.id==a&&(l.subItems=e.subItems||[],l.name=s)})),c[l.type+"Id"]=a,-1!=a&&l.subItems.length||(c[""+l.subType]=-1,r[0].name=-1===a?"全城":s),this.setData({selectedItems:c,activeAreaFilter:l}),-1!=a&&l.subItems.length||this.confirmFeatureItems("trigger");var d;d="district"===l.type?"business":"subway",-1==a?this.stats("b_movie_wbaqwnt3_mc",{click_type:d}):this.stats("b_movie_q9i90077_mc",{click_type:d,id:a,name:s})}},onTapSecondLVItems:function(e){var t=e.currentTarget.dataset,a=t.id,s=t.name,i=this.data,r=i.selectBarItems,n=i.selectedItems,c=i.activeAreaFilter,l="";"district"===c.type?(n.areaId=a,l="business"):(n.stationId=a,l="subway"),r[0].name=-1===a?c.name:s,this.setData({selectedItems:n,selectBarItems:r}),this.confirmFeatureItems("trigger"),this.stats("b_movie_2cefan9f_mc",{click_type:l,id:a,name:s})},getSelectItems:function(e,a){var s=this,i=t.$location;return t.request().get("/mmcs/cinema/v1/select/movie/items.json").query({cityId:i.city?i.city.id:1,channelId:t.channelId,movieId:e,showDate:a}).header("token",t.$user.token).host("api").ta().end().then((function(e){var t=e.body.data;return t.line=t.subway,t.hallType&&t.hallType.subItems&&t.hallType.subItems.forEach((function(e){e.nameLength=function(e){if(!e||!e.length)return 0;for(var t=0,a=0,s=e.length;a<s;a++){var i=e.charCodeAt(a);t+=i>=0&&i<=128?1:2}return t}(e.name)})),s.setData({selectItems:t}),t})).catch((function(e){s.reportError(e)}))},onTapSelectBar:function(e){var t=e.currentTarget.dataset.index;this.setSelectorHeight(),this.toggleSelectBar(t);var a=this.data,s=a.showCouponModal,i=a.showBgModal;s&&this.triggerEvent("showCouponFn",{showCoupons:!i});var r;r=0===t?"area":1===t?"brand":"feature",this.stats("b_movie_z1ccpwkk_mc",{click_type:r})},closeModal:function(){this.toggleSelectBar()},setSelectorHeight:function(){var e=t.systemInfoSync().windowWidth,a=this.data,s=a.cinemaNoticeShow,i=a.releaseNoticeShow,r=a.AdBanner,n=a.cinemasLength,c=778;(s||i)&&(c-=110),r&&r.banner&&r.banner.length&&(c-=120),0===n&&(c-=400),this.setData({selectorHeight:c,clienWidth:e})},toggleSelectBar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1,a=this.data.selectBarItems.map((function(t,a){return t.isActive=a==e&&!t.isActive,t})),s=!!a.filter((function(e){return e.isActive})).length,i=this.data.selectedItems,r=i.hallTypeId,n=i.serviceId,c=i.languageId,l=i.dimId;t.emit("toggleSelectBar",s),this.setData({selectBarItems:a,showBgModal:s,filterItems:{hallTypeId:r,serviceId:n,languageId:c,dimId:l}})},getFilterText:function(){var e=this.data,t=e.filterItems,a=e.selectItems,s=[];["service","language","dim","hallType"].forEach((function(e){if(a[e]&&a[e].subItems&&a[e].subItems.length>0)for(var i=a[e].subItems,r=e+"Id",n=0;n<i.length;n++){var c="service"===e?i[n].id:i[n].code;if(c!==("service"===e?-1:"all")&&t[r]===c){s.push(i[n].name);break}}}));var i=s.join("，");return(i=i.length>8?i.substring(0,8)+"...":i)||"筛选"},doNothing:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/select-bar/_index.js'});require("pages/cinemasub/components/select-bar/_index.js");$gwx28_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_11 || [];
function gz$gwx28_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_11=true;
var x=['./pages/cinemasub/components/singleAd/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_11_1()
var tMH=_v()
_(r,tMH)
if(_oz(z,0,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/singleAd/_index.wxml'] = [$gwx28_XC_11, './pages/cinemasub/components/singleAd/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/singleAd/_index.wxml'] = $gwx28_XC_11( './pages/cinemasub/components/singleAd/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/singleAd/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/singleAd/_index.js";define("pages/cinemasub/components/singleAd/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../scripts/banner").maoyanBanner,e=require("../../../../constant/myt"),i=getApp();Component({properties:{bannerId:String,buyId:String,movieId:{type:Number||String,observer:function(t,e){e&&t!==e&&this.getAd()}},cinemaId:{type:Number||String,observer:function(t,e){e&&t!==e&&this.getAd()}},plistLen:Number},data:{},methods:{getAd:function(){var t=this.properties,e=t.cinemaId,n=void 0===e?"":e,a=t.movieId,o=void 0===a?"":a,d=t.bannerId,r=t.buyId,s=i.getPropSafely("$location.city.id",i,0),u=i.getPropSafely("$user.userId",i,0);if(n&&o){var h={cinemaId:n,movieId:o};d&&this.getBannerData(s,d,u,h),r&&this.getBuyData(s,r,u,h)}},getBannerData:function(e,i,n,a){var o=this;t(e,i,n,a).then((function(t){t&&t.length>0?(o.setData({ad:t[0],show:!0}),o.onShow(t[0],i)):o.setData({ad:null,show:!1})})).catch((function(t){o.setData({ad:null,show:!1})}))},getBuyData:function(e,i,n,a){var o=this;t(e,i,n,a).then((function(t){t&&t.length>0?(o.setData({buy:t[0]}),o.triggerEvent("showBuy",{showBuy:!0,buyImg:t[0].image||""}),o.properties.plistLen>0&&o.onShow(t[0],i)):(o.setData({buy:null}),o.triggerEvent("showBuy",{showBuy:!1,buyImg:""}))})).catch((function(t){o.setData({buy:null}),o.triggerEvent("showBanner",{showBanner:!1,buyImg:""})}))},goToAdDetail:function(){var t=this.properties,n=t.movieId,a=void 0===n?"":n,o=t.cinemaId,d=void 0===o?"":o,r=this.data,s=r.ad,u=r.bannerId,h=s.link,m=void 0===h?"":h;e.props.stats(e.mge_bid,{positionId:u,ad_id:s.adId,materialId:s.materialId,movie_id:a,cinema_id:d}),i.goto(m)},onShow:function(t,i){var n=this.properties,a=n.movieId,o=void 0===a?"":a,d=n.cinemaId,r=void 0===d?"":d,s=t.adId,u=void 0===s?"":s,h=t.materialId,m=void 0===h?"":h;e.props.stats("view",e.mpt_bid,{positionId:i,ad_id:u,materialId:m,movie_id:o,cinema_id:r})}},attached:function(){this.getAd()}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/singleAd/_index.js'});require("pages/cinemasub/components/singleAd/_index.js");$gwx28_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_12 || [];
function gz$gwx28_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-address-container one-px-border-both'])
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'tel']],[[2,'=='],[[6],[[6],[[7],[3,'cinema']],[3,'tel']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'tel']],[[2,'>'],[[6],[[6],[[7],[3,'cinema']],[3,'tel']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'cinema']],[3,'featureTags']])
Z([3,'tag'])
Z([3,'onTabFeature'])
Z([a,[3,'feature-item '],[[2,'?:'],[[2,'<'],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[6],[[7],[3,'cinema']],[3,'featureTags']],[3,'length']]],[1,'one-px-border-bottom'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[7])
Z([[6],[[6],[[7],[3,'cinema']],[3,'notice']],[3,'length']])
Z([[7],[3,'licenseLength']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_12=true;
var x=['./pages/cinemasub/detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_12_1()
var bOH=e_[x[0]].j
var oRH=_n('view')
_rz(z,oRH,'class',0,e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,1,e,s,gg)){fSH.wxVkey=1
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,2,e,s,gg)){cTH.wxVkey=1
}
fSH.wxXCkey=1
cTH.wxXCkey=1
_(r,oRH)
var hUH=_v()
_(r,hUH)
var oVH=function(oXH,cWH,lYH,gg){
var t1H=_mz(z,'view',['bindtap',5,'class',1,'data-url',2],[],oXH,cWH,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,8,oXH,cWH,gg)){e2H.wxVkey=1
}
e2H.wxXCkey=1
_(lYH,t1H)
return lYH
}
hUH.wxXCkey=2
_2z(z,3,oVH,e,s,gg,hUH,'item','index','tag')
var oPH=_v()
_(r,oPH)
if(_oz(z,9,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(r,xQH)
if(_oz(z,10,e,s,gg)){xQH.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oPH.wxXCkey=1
xQH.wxXCkey=1
bOH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/detail.wxml'] = [$gwx28_XC_12, './pages/cinemasub/detail.wxml'];else __wxAppCode__['pages/cinemasub/detail.wxml'] = $gwx28_XC_12( './pages/cinemasub/detail.wxml' );
	;__wxRoute = "pages/cinemasub/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/detail.js";define("pages/cinemasub/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],a=!0,i=!1,r=void 0;try{for(var o,c=e[Symbol.iterator]();!(a=(o=c.next()).done)&&(n.push(o.value),!t||n.length!==t);a=!0);}catch(e){i=!0,r=e}finally{try{!a&&c.return&&c.return()}finally{if(i)throw r}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=getApp(),n={cinemaid:""};t.MoviePage({val_cid:"c_movie_1lqi6b5x",val_val:n,data:{cinema:{},tagImgShow:!0,licenseLength:0},onLoad:function(e){n.cinemaid=e.cinemaId,this.getCinema(e.cinemaId)},getCinema:function(n){var a=this,i=t.$user,r=t.$location,o={cinemaId:n,channelId:t.channelId};r.city&&(o.ci=r.city.id),this.loading(!0),t.request().get("/mmcs/cinema/v1/cinema.json").query(o).header({token:i.token}).host("api").ta().end().then((function(t){if(a.loading(!1),200===t.statusCode&&t.body.success){var n,i,r=t.body.data;r.sc=r.s.toFixed(1),r.tel&&(n=r.tel.split(" "),i=e(n,1),r.tel=i[0]),r.notice&&(r.notice=r.notice.split("<br/>")),r.tel&&(r.tel=r.tel.split("/")),a.setData({cinema:r,licenseLength:r.cinemaLicenseInfo.licenseList.length})}})).catch((function(e){a.loading(!1),a.data.movies&&0!==a.data.movies.length?a.handleError(e):a.handleError(e,"page")}))},onTabFeature:function(e){var n=e.currentTarget.dataset.url;n&&(n+="&wxEnv=wxapp",n=encodeURIComponent(n.replace("http:","https:")),t.goto("/pages/webview/webview?url="+n))},showMap:function(){wx.openLocation({latitude:this.data.cinema.lat,longitude:this.data.cinema.lng,name:this.data.cinema.nm,address:this.data.cinema.addr})},onTapPhone:function(e){var t=e.currentTarget.dataset.phone;t&&wx.makePhoneCall({phoneNumber:t})},imgLoadError:function(e){this.setData({tagImgShow:!1})},onTapLicense:function(e){var t=this.data.cinema.cinemaLicenseInfo.licenseList.map((function(e){var t=e.img;return t&&t.includes("s3plus.sankuai.com")?t.split("?")[0]:t}));wx.previewImage({current:t[e.currentTarget.dataset.index],urls:t})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/detail.js'});require("pages/cinemasub/detail.js");$gwx28_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_13 || [];
function gz$gwx28_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'movies']],[[6],[[7],[3,'movies']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_13=true;
var x=['./pages/cinemasub/fan-meeting-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_13_1()
var o4H=e_[x[0]].j
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
x5H.wxXCkey=1
o4H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/fan-meeting-list.wxml'] = [$gwx28_XC_13, './pages/cinemasub/fan-meeting-list.wxml'];else __wxAppCode__['pages/cinemasub/fan-meeting-list.wxml'] = $gwx28_XC_13( './pages/cinemasub/fan-meeting-list.wxml' );
	;__wxRoute = "pages/cinemasub/fan-meeting-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/fan-meeting-list.js";define("pages/cinemasub/fan-meeting-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{movies:[],textFromTicketStatus:{0:"购票",1:"满座",2:"停售",3:"停售",4:"购票",5:"特惠",6:"购票",7:"购票"}},onLoad:function(e){this.cinemaId=+e.cinemaId},onShow:function(){this.getFansMeeting()},getFansMeeting:function(){var t=this,a=e.$location,n=e.$user,i={channelId:70001,ci:a.city.id||1,cinemaId:this.cinemaId,clientType:"wechat_small_program"};e.request().get("/mmcs/cinema/feature/fansmeeting.json").query(i).header("token",n.token).host("api").decrawler().then((function(e){if(t.loading(!1),200===e.statusCode&&e.body.success){var a=e.body.data;t.setData({movies:a.fansMeetings})}})).catch((function(e){t.loading(!1)}))},onTapBuy:function(t){var a=t.currentTarget.dataset,n=a.seqno,i=a.status;2!==Number(i)&&3!==Number(i)&&e.goto("/pages/cinemasub/seat?seqNo="+n)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/fan-meeting-list.js'});require("pages/cinemasub/fan-meeting-list.js");$gwx28_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_14 || [];
function gz$gwx28_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-nav'])
Z([[7],[3,'bgColor']])
Z([[7],[3,'navOpacity']])
Z([[7],[3,'navType']])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'navDesc']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[1,'']])
Z([[7],[3,'navigationTextStyle']])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'img']],[1,'']])
Z([1,true])
Z([3,'header-container'])
Z([[2,'?:'],[[7],[3,'showMovieInfo']],[[7],[3,'bgColor']],[1,'']])
Z([3,'calHeaderHeight'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'urlParams']],[[6],[[7],[3,'urlParams']],[3,'cityId']]],[1,null]])
Z([3,'bonus-banner'])
Z([[2,'&&'],[[7],[3,'showMovieInfo']],[[2,'||'],[[6],[[7],[3,'movie']],[3,'img']],[[2,'!'],[[6],[[7],[3,'cinemas']],[3,'length']]]]])
Z([3,'movie-info-container one-px-border-bottom'])
Z([a,[3,'background-color:'],z[1]])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-content scroll-view-stats'])
Z([[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],[[6],[[7],[3,'movie']],[3,'img']],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([3,'b_movie_ffn1pi37_mc'])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'type',[[2,'?:'],[[6],[[7],[3,'movie']],[3,'couponLabel']],[1,1],[1,2]]]])
Z([3,'b_movie_ffn1pi37_mv'])
Z([3,'poster-container'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[6],[[7],[3,'movie']],[3,'couponLabel']])
Z([[6],[[7],[3,'movie']],[3,'vd']])
Z([3,'movie-info'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[6],[[7],[3,'movie']],[3,'versionList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[8],'tag',[[6],[[7],[3,'item']],[3,'abbTag']]],[[8],'isIMAX',[[6],[[7],[3,'item']],[3,'isIMAX']]]],[[8],'from',[1,'cinema']]],[[8],'isGrey',[1,true]]])
Z([3,'movie-tag'])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'pubDesc']],[[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]]])
Z([[6],[[7],[3,'movie']],[3,'globalReleased']])
Z([3,'movie-score'])
Z([[6],[[7],[3,'movie']],[3,'sc']])
Z([[6],[[7],[3,'movie']],[3,'scoreLabel']])
Z(z[36])
Z(z[37])
Z([[6],[[7],[3,'movie']],[3,'scDesc']])
Z([[6],[[7],[3,'movie']],[3,'wish']])
Z([[2,'>'],[[6],[[7],[3,'actionList']],[3,'length']],[1,0]])
Z([[7],[3,'actionList']])
Z(z[31])
Z([3,'onTapNavi'])
Z([3,'action-item-wrapper scroll-view-stats'])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'activity_name',[[6],[[7],[3,'item']],[3,'title']]]],[[8],'activity_id',[[6],[[7],[3,'item']],[3,'topicId']]]])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'b_movie_zpzdfv4b_mc'])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'index',[[2,'+'],[[7],[3,'index']],[1,1]]]],[[8],'custom',[[9],[[8],'activity_name',[[6],[[7],[3,'item']],[3,'title']]],[[8],'activity_id',[[6],[[7],[3,'item']],[3,'topicId']]]]]])
Z([3,'b_movie_zpzdfv4b_mv'])
Z([[2,'+'],[1,'action-item-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([a,[3,'flex flex-column cinema-movie-list-container '],[[2,'?:'],[[7],[3,'isIphone']],[1,'ios'],[1,'android']]])
Z([a,[3,'min-height:'],[[2,'?:'],[[6],[[7],[3,'cinemas']],[3,'length']],[1,'100%'],[1,'800rpx']],[3,';top:'],[[2,'?:'],[[2,'!'],[[7],[3,'showMovieInfo']]],[1,'0'],[1,'']]])
Z([3,'select-sticky'])
Z([3,'date-list'])
Z([a,[3,'top: '],[[7],[3,'stickyTop']],[3,'rpx']])
Z([[6],[[7],[3,'dates']],[3,'length']])
Z([[7],[3,'dates']])
Z(z[31])
Z([3,'dayChangeHandler'])
Z([3,'tab-item scroll-view-stats movie-date-item'])
Z([[6],[[7],[3,'item']],[3,'date']])
Z([[7],[3,'index']])
Z([3,'b_movie_stzp4879_mc'])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'show_date',[[6],[[7],[3,'item']],[3,'date']]]]])
Z([3,'b_movie_stzp4879_mv'])
Z(z[68])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'type']],[1,0]]],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'picImg']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'picImg']],[3,'url']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'type']],[1,1]]])
Z([3,'cinema-desc-tag'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'desc']]],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'content']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'labelResource']],[[6],[[6],[[7],[3,'item']],[3,'labelResource']],[3,'desc']]])
Z([3,'doRefresh'])
Z([3,'onToggleSelectBar'])
Z([3,'select-bar'])
Z([[7],[3,'isAssignCity']])
Z(z[20][2])
Z([[7],[3,'showBgModal']])
Z([[6],[[7],[3,'cinemas']],[3,'length']])
Z([[7],[3,'cinemas']])
Z(z[31])
Z(z[46])
Z([a,[3,'cinema-navi '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'collectId']]],[1,'show-collect'],[1,'']]])
Z([a,[3,'/pages/cinemasub/cinema?cinemaId\x3d'],[[6],[[7],[3,'item']],[3,'id']],[3,'\x26movieId\x3d'],[[7],[3,'optMovieId']],[3,'\x26movieName\x3d'],[[6],[[7],[3,'movie']],[3,'name']],[3,'\x26day\x3d'],[[7],[3,'day']]])
Z([3,'tapItem'])
Z([3,'showCollectModal'])
Z([3,'cinema-container scroll-view-stats'])
Z(z[66])
Z([[7],[3,'item']])
Z([3,'b_movie_t0uvh3uy_mv'])
Z([[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'cinemaid',[[6],[[7],[3,'item']],[3,'id']]]],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]]],[[8],'custom',[[9],[[9],[[8],'click_type',[[2,'?:'],[[7],[3,'isFilter']],[1,2],[1,1]]],[[8],'label',[[6],[[7],[3,'item']],[3,'userFeature']]]],[[8],'tag_name',[[6],[[7],[3,'item']],[3,'tagName']]]]]])
Z([a,[3,'j-cinema-'],z[66]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'collectId']]])
Z([3,'cinema-cell-content one-px-border-bottom'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userFeature']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userFeature']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userFeature']],[1,3]])
Z([[6],[[7],[3,'item']],[3,'priceDesc']])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([3,'labelItem'])
Z([[6],[[7],[3,'item']],[3,'cinemaLabelResource']])
Z(z[31])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'labelItem']],[3,'type']],[1,0]],[[7],[3,'tagImgShow']]])
Z([[2,'==='],[[6],[[7],[3,'labelItem']],[3,'type']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'cellShows']],[[6],[[6],[[7],[3,'item']],[3,'cellShows']],[3,'length']]])
Z([3,'p'])
Z([[6],[[7],[3,'item']],[3,'cellShows']])
Z([3,'i'])
Z([3,'tapShow'])
Z([3,'show scroll-view-stats'])
Z(z[87][2])
Z(z[66])
Z(z[92])
Z([[6],[[7],[3,'p']],[3,'seqNo']])
Z([3,'b_movie_qzs1frge_mv'])
Z([[9],[[9],[[9],[[8],'cinemaid',[[6],[[7],[3,'item']],[3,'id']]],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[9],[[9],[[9],[[9],[[8],'click_type',[[2,'?:'],[[7],[3,'isFilter']],[1,2],[1,1]]],[[8],'seq_number',[[6],[[7],[3,'p']],[3,'seqNo']]]],[[8],'style',[[2,'?:'],[[6],[[7],[3,'p']],[3,'showLabelResource']],[1,1],[1,2]]]],[[8],'label',[[6],[[7],[3,'item']],[3,'userFeature']]]],[[8],'tag_name',[[6],[[7],[3,'item']],[3,'tagName']]]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'p']],[3,'showLabelResource']],[[6],[[6],[[7],[3,'p']],[3,'showLabelResource']],[3,'picImg']]],[[6],[[6],[[6],[[7],[3,'p']],[3,'showLabelResource']],[3,'picImg']],[3,'url']]])
Z([[2,'&&'],[[6],[[7],[3,'p']],[3,'cellTag']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'p']],[3,'labelResource']],[[6],[[6],[[7],[3,'p']],[3,'labelResource']],[3,'length']]]]])
Z([[6],[[7],[3,'p']],[3,'nextDayFlag']])
Z([3,'recent-times'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'cinemaNameLabelResource']],[[6],[[6],[[7],[3,'item']],[3,'cinemaNameLabelResource']],[3,'length']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'cinemaNameLabelResource']],[1,0]],[3,'picImg']]],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'cinemaNameLabelResource']],[1,0]],[3,'picImg']],[3,'url']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'lastShowTimes']],[[6],[[6],[[7],[3,'item']],[3,'lastShowTimes']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'cellShows']],[[6],[[6],[[7],[3,'item']],[3,'cellShows']],[3,'length']]],[[6],[[7],[3,'item']],[3,'userVipInfo']]],[[6],[[6],[[7],[3,'item']],[3,'userVipInfo']],[3,'vipDesc']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'dates']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]]])
Z([3,'doNothing'])
Z([3,'no-cinema error-page middle-center-page scroll-view-stats'])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]],[[8],'type',[[2,'?:'],[[7],[3,'isFilter']],[1,2],[1,1]]]],[[8],'custom',[[8],'show_date',[[7],[3,'day']]]]])
Z([3,'b_movie_vjukil6k_mv'])
Z([[7],[3,'noDate']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]],[[7],[3,'showError']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'isFilter']]]])
Z([[7],[3,'nextDay']])
Z(z[63])
Z([a,[3,'empty-btn '],[[2,'?:'],[[7],[3,'showSkipText']],[1,'has-skip'],[1,'']]])
Z([[6],[[7],[3,'nextDay']],[3,'date']])
Z([[6],[[7],[3,'nextDay']],[3,'index']])
Z([3,'true'])
Z([[7],[3,'showSkipText']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]],[[7],[3,'isFilter']]])
Z(z[135])
Z([[10],[[7],[3,'LocateBanner']]])
Z([3,'locate-banner'])
Z([[2,'&&'],[[6],[[7],[3,'paging']],[3,'hasMore']],[[6],[[7],[3,'cinemas']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'cinemas']]],[[6],[[7],[3,'dates']],[3,'length']]],[[2,'!=='],[[7],[3,'day']],[[6],[[6],[[7],[3,'dates']],[1,0]],[3,'date']]]])
Z([3,'setShareImage'])
Z([3,'showSettingDialog'])
Z([3,'cinema'])
Z([3,'shareDialog'])
Z([[7],[3,'movie']])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
Z([[7],[3,'showStar']])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
Z([[9],[[9],[[9],[[8],'isShowCityErrorPage',[[7],[3,'isShowCityErrorPage']]],[[8],'isShowOpenLocationAlertMoal',[[7],[3,'isShowOpenLocationAlertMoal']]]],[[8],'isShowUseLocationCityConfirmModal',[[7],[3,'isShowUseLocationCityConfirmModal']]]],[[8],'locationCity',[[7],[3,'locationCity']]]])
Z([3,'city-error'])
Z(z[158])
Z([3,'city-error-modal'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_14=true;
var x=['./pages/cinemasub/movie.wxml','../../tpl/search/_search-bar.wxml','../../tpl/locate-banner.wxml','../../tpl/access-limit.wxml','../../tpl/movie-tag.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_14_1()
var f7H=e_[x[0]].i
var c8H=e_[x[0]].j
_ai(f7H,x[1],e_,x[0],1,1)
_ai(f7H,x[2],e_,x[0],1,50)
_ai(f7H,x[3],e_,x[0],1,94)
_ai(f7H,x[4],e_,x[0],1,137)
var lCI=_mz(z,'movienavigation',['id',0,'navBgColor',1,'navOpacity',1,'navType',2,'navigationDesc',3,'navigationText',4,'navigationTextStyle',5,'posterImage',6,'showBackImage',7],[],e,s,gg)
_(r,lCI)
var aDI=_n('view')
_rz(z,aDI,'id',9,e,s,gg)
var eFI=_mz(z,'bonus-banner',['bgColor',10,'bind:afterAnimation',1,'city',2,'id',3],[],e,s,gg)
_(aDI,eFI)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,14,e,s,gg)){tEI.wxVkey=1
var bGI=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var xII=_mz(z,'view',['catchtap',17,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6],[],e,s,gg)
var oJI=_n('div')
_rz(z,oJI,'class',24,e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,25,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,26,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(oJI,hMI)
if(_oz(z,27,e,s,gg)){hMI.wxVkey=1
}
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
_(xII,oJI)
var oNI=_n('view')
_rz(z,oNI,'class',28,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,29,e,s,gg)){cOI.wxVkey=1
var aRI=_v()
_(cOI,aRI)
var tSI=function(bUI,eTI,oVI,gg){
var oXI=_v()
_(oVI,oXI)
var fYI=_oz(z,33,bUI,eTI,gg)
var cZI=_gd(x[0],fYI,e_,d_)
if(cZI){
var h1I=_1z(z,32,bUI,eTI,gg) || {}
var cur_globalf=gg.f
oXI.wxXCkey=3
cZI(h1I,h1I,oXI,gg)
gg.f=cur_globalf
}
else _w(fYI,x[0],1,2519)
return oVI
}
aRI.wxXCkey=2
_2z(z,30,tSI,e,s,gg,aRI,'item','index','index')
var oPI=_v()
_(cOI,oPI)
if(_oz(z,34,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,35,e,s,gg)){lQI.wxVkey=1
var o2I=_n('view')
_rz(z,o2I,'class',36,e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,37,e,s,gg)){c3I.wxVkey=1
var o4I=_v()
_(c3I,o4I)
if(_oz(z,38,e,s,gg)){o4I.wxVkey=1
}
o4I.wxXCkey=1
}
else{c3I.wxVkey=2
}
c3I.wxXCkey=1
_(lQI,o2I)
}
else{lQI.wxVkey=2
var l5I=_n('view')
_rz(z,l5I,'class',39,e,s,gg)
var a6I=_v()
_(l5I,a6I)
if(_oz(z,40,e,s,gg)){a6I.wxVkey=1
var t7I=_v()
_(a6I,t7I)
if(_oz(z,41,e,s,gg)){t7I.wxVkey=1
}
t7I.wxXCkey=1
}
else if(_oz(z,42,e,s,gg)){a6I.wxVkey=2
}
a6I.wxXCkey=1
_(lQI,l5I)
}
oPI.wxXCkey=1
lQI.wxXCkey=1
}
else{cOI.wxVkey=2
}
cOI.wxXCkey=1
_(xII,oNI)
_(bGI,xII)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,43,e,s,gg)){oHI.wxVkey=1
var e8I=_v()
_(oHI,e8I)
var b9I=function(xAJ,o0I,oBJ,gg){
var cDJ=_mz(z,'view',['catchtap',46,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],xAJ,o0I,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,54,xAJ,o0I,gg)){hEJ.wxVkey=1
}
hEJ.wxXCkey=1
_(oBJ,cDJ)
return oBJ
}
e8I.wxXCkey=2
_2z(z,44,b9I,e,s,gg,e8I,'item','index','index')
}
oHI.wxXCkey=1
_(tEI,bGI)
}
tEI.wxXCkey=1
_(r,aDI)
var oFJ=_mz(z,'view',['class',55,'style',1],[],e,s,gg)
var lIJ=_mz(z,'view',['class',57,'id',1,'style',2],[],e,s,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,60,e,s,gg)){aJJ.wxVkey=1
var tKJ=_v()
_(aJJ,tKJ)
var eLJ=function(oNJ,bMJ,xOJ,gg){
var fQJ=_mz(z,'view',['data-view_list',-1,'bindtap',63,'class',1,'data-date',2,'data-index',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7],[],oNJ,bMJ,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,71,oNJ,bMJ,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(fQJ,hSJ)
if(_oz(z,72,oNJ,bMJ,gg)){hSJ.wxVkey=1
var oTJ=_n('view')
_rz(z,oTJ,'class',73,oNJ,bMJ,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,74,oNJ,bMJ,gg)){cUJ.wxVkey=1
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,75,oNJ,bMJ,gg)){oVJ.wxVkey=1
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
_(hSJ,oTJ)
}
cRJ.wxXCkey=1
hSJ.wxXCkey=1
_(xOJ,fQJ)
return xOJ
}
tKJ.wxXCkey=2
_2z(z,61,eLJ,e,s,gg,tKJ,'item','index','index')
}
var lWJ=_mz(z,'selectBar',['bind:refreshCinemas',76,'bind:toggle',1,'id',2,'isAssignCity',3,'movieId',4,'showBgModal',5],[],e,s,gg)
_(lIJ,lWJ)
aJJ.wxXCkey=1
_(oFJ,lIJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,82,e,s,gg)){cGJ.wxVkey=1
var aXJ=_v()
_(cGJ,aXJ)
var tYJ=function(b1J,eZJ,o2J,gg){
var o4J=_mz(z,'navigator',['catchtap',85,'class',1,'data-url',2],[],b1J,eZJ,gg)
var f5J=_mz(z,'view',['data-view_list',-1,'bindtap',88,'catchlongpress',1,'class',2,'data-index',3,'data-item',4,'data-view_bid',5,'data-view_lab',6,'id',7],[],b1J,eZJ,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,96,b1J,eZJ,gg)){c6J.wxVkey=1
}
var h7J=_n('view')
_rz(z,h7J,'class',97,b1J,eZJ,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,98,b1J,eZJ,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,99,b1J,eZJ,gg)){c9J.wxVkey=1
}
var o0J=_v()
_(h7J,o0J)
if(_oz(z,100,b1J,eZJ,gg)){o0J.wxVkey=1
}
var lAK=_v()
_(h7J,lAK)
if(_oz(z,101,b1J,eZJ,gg)){lAK.wxVkey=1
}
var aBK=_v()
_(h7J,aBK)
if(_oz(z,102,b1J,eZJ,gg)){aBK.wxVkey=1
}
var bEK=_v()
_(h7J,bEK)
var oFK=function(oHK,xGK,fIK,gg){
var hKK=_v()
_(fIK,hKK)
if(_oz(z,106,oHK,xGK,gg)){hKK.wxVkey=1
}
var oLK=_v()
_(fIK,oLK)
if(_oz(z,107,oHK,xGK,gg)){oLK.wxVkey=1
}
hKK.wxXCkey=1
oLK.wxXCkey=1
return fIK
}
bEK.wxXCkey=2
_2z(z,104,oFK,b1J,eZJ,gg,bEK,'labelItem','index','index')
var tCK=_v()
_(h7J,tCK)
if(_oz(z,108,b1J,eZJ,gg)){tCK.wxVkey=1
var cMK=_v()
_(tCK,cMK)
var oNK=function(aPK,lOK,tQK,gg){
var bSK=_mz(z,'navigator',['data-view_list',-1,'catchtap',112,'class',1,'data-cinemaid',2,'data-index',3,'data-item',4,'data-seqno',5,'data-view_bid',6,'data-view_lab',7],[],aPK,lOK,gg)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,120,aPK,lOK,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(bSK,xUK)
if(_oz(z,121,aPK,lOK,gg)){xUK.wxVkey=1
}
var oVK=_v()
_(bSK,oVK)
if(_oz(z,122,aPK,lOK,gg)){oVK.wxVkey=1
}
oTK.wxXCkey=1
xUK.wxXCkey=1
oVK.wxXCkey=1
_(tQK,bSK)
return tQK
}
cMK.wxXCkey=2
_2z(z,110,oNK,b1J,eZJ,gg,cMK,'p','index','i')
}
else{tCK.wxVkey=2
var fWK=_n('view')
_rz(z,fWK,'class',123,b1J,eZJ,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,124,b1J,eZJ,gg)){cXK.wxVkey=1
}
var hYK=_v()
_(fWK,hYK)
if(_oz(z,125,b1J,eZJ,gg)){hYK.wxVkey=1
}
cXK.wxXCkey=1
hYK.wxXCkey=1
_(tCK,fWK)
}
var eDK=_v()
_(h7J,eDK)
if(_oz(z,126,b1J,eZJ,gg)){eDK.wxVkey=1
}
o8J.wxXCkey=1
c9J.wxXCkey=1
o0J.wxXCkey=1
lAK.wxXCkey=1
aBK.wxXCkey=1
tCK.wxXCkey=1
eDK.wxXCkey=1
_(f5J,h7J)
c6J.wxXCkey=1
_(o4J,f5J)
_(o2J,o4J)
return o2J
}
aXJ.wxXCkey=2
_2z(z,83,tYJ,e,s,gg,aXJ,'item','index','index')
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,127,e,s,gg)){oHJ.wxVkey=1
var oZK=_mz(z,'view',['catchtouchmove',128,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,132,e,s,gg)){c1K.wxVkey=1
}
else if(_oz(z,133,e,s,gg)){c1K.wxVkey=2
}
else if(_oz(z,134,e,s,gg)){c1K.wxVkey=3
var o2K=_v()
_(c1K,o2K)
if(_oz(z,135,e,s,gg)){o2K.wxVkey=1
var l3K=_mz(z,'view',['bindtap',136,'class',1,'data-date',2,'data-index',3,'data-next',4],[],e,s,gg)
var a4K=_v()
_(l3K,a4K)
if(_oz(z,141,e,s,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
_(o2K,l3K)
}
o2K.wxXCkey=1
}
else if(_oz(z,142,e,s,gg)){c1K.wxVkey=4
var t5K=_v()
_(c1K,t5K)
if(_oz(z,143,e,s,gg)){t5K.wxVkey=1
}
t5K.wxXCkey=1
}
c1K.wxXCkey=1
_(oHJ,oZK)
}
cGJ.wxXCkey=1
oHJ.wxXCkey=1
_(r,oFJ)
var e6K=_v()
_(r,e6K)
var b7K=_oz(z,145,e,s,gg)
var o8K=_gd(x[0],b7K,e_,d_)
if(o8K){
var x9K=_1z(z,144,e,s,gg) || {}
var cur_globalf=gg.f
e6K.wxXCkey=3
o8K(x9K,x9K,e6K,gg)
gg.f=cur_globalf
}
else _w(b7K,x[0],1,15045)
var h9H=_v()
_(r,h9H)
if(_oz(z,146,e,s,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(r,o0H)
if(_oz(z,147,e,s,gg)){o0H.wxVkey=1
}
var o0K=_mz(z,'sharedialog',['bindsetimage',148,'bindshowsetting',1,'fromPage',2,'id',3,'movieData',4],[],e,s,gg)
_(r,o0K)
var fAL=_mz(z,'dialog',['customClass',153,'id',1],[],e,s,gg)
_(r,fAL)
var cAI=_v()
_(r,cAI)
if(_oz(z,155,e,s,gg)){cAI.wxVkey=1
}
var cBL=_v()
_(r,cBL)
var hCL=_oz(z,157,e,s,gg)
var oDL=_gd(x[0],hCL,e_,d_)
if(oDL){
var cEL=_1z(z,156,e,s,gg) || {}
var cur_globalf=gg.f
cBL.wxXCkey=3
oDL(cEL,cEL,cBL,gg)
gg.f=cur_globalf
}
else _w(hCL,x[0],1,15877)
var oFL=_v()
_(r,oFL)
var lGL=_oz(z,159,e,s,gg)
var aHL=_gd(x[0],lGL,e_,d_)
if(aHL){
var tIL=_1z(z,158,e,s,gg) || {}
var cur_globalf=gg.f
oFL.wxXCkey=3
aHL(tIL,tIL,oFL,gg)
gg.f=cur_globalf
}
else _w(lGL,x[0],1,15940)
var eJL=_v()
_(r,eJL)
var bKL=_oz(z,161,e,s,gg)
var oLL=_gd(x[0],bKL,e_,d_)
if(oLL){
var xML=_1z(z,160,e,s,gg) || {}
var cur_globalf=gg.f
eJL.wxXCkey=3
oLL(xML,xML,eJL,gg)
gg.f=cur_globalf
}
else _w(bKL,x[0],1,16076)
var oBI=_v()
_(r,oBI)
if(_oz(z,162,e,s,gg)){oBI.wxVkey=1
var oNL=_mz(z,'yoda-slider',['bind:sliderEvent',163,'id',1,'title',2],[],e,s,gg)
_(oBI,oNL)
}
_ic(x[5],e_,x[0],e,s,r,gg);
h9H.wxXCkey=1
o0H.wxXCkey=1
cAI.wxXCkey=1
oBI.wxXCkey=1
oBI.wxXCkey=3
f7H.pop()
f7H.pop()
f7H.pop()
f7H.pop()
c8H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/movie.wxml'] = [$gwx28_XC_14, './pages/cinemasub/movie.wxml'];else __wxAppCode__['pages/cinemasub/movie.wxml'] = $gwx28_XC_14( './pages/cinemasub/movie.wxml' );
	;__wxRoute = "pages/cinemasub/movie";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/movie.js";define("pages/cinemasub/movie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(n,o){try{var s=e[n](o),r=s.value}catch(t){return void i(t)}if(!s.done)return Promise.resolve(r).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(r)}("next")}))}}var i,a=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],a=!0,n=!1,o=void 0;try{for(var s,r=t[Symbol.iterator]();!(a=(s=r.next()).done)&&(i.push(s.value),!e||i.length!==e);a=!0);}catch(t){n=!0,o=t}finally{try{!a&&r.return&&r.return()}finally{if(n)throw o}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},o=require("../../scripts/utils"),s=(i=o)&&i.__esModule?i:{default:i},r=getApp(),c=require("../../scripts/date2.js"),l=require("../../tpl/search/_search-bar"),d=require("../../tpl/locate-banner"),h=require("../../tpl/access-limit"),u=r.require("scripts/movie"),m=u.movieWish,v=u.versionList,f=u.delComment,p=u.source,g=require("../movie/scripts/comment").getActionList,y={movie_id:"",custom:{page_type:1}},I={offset:0,limit:15,hasMore:!0},w="#1f1f26",b={brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,sort:"default",hallType:-1,lang:-1,dim:-1,pre:-1,serve:-1,showStartTime:"00:00",showEndTime:"24:00"},x=["hallType","lang","dim","pre","serve"];r.MoviePage(n({},l,{needCity:!0,val_cid:"c_movie_i4oexrk3",val_val:y,data:n({},l.data,{movie:{id:0},showMovieInfo:!0,dates:void 0,cinemas:null,vipTag:[],coupon:[],day:null,pagingMap:{},paging:I,ci:255,tagImgShow:!0,showCouponModal:!1,cinemaLength:0,bgColor:w,actionList:[],collectId:-999,isFilter:!1,nextDay:null,isFirstEnter:!1,showSkipText:!1,showSkipTime:3,showError:!1,navType:1,headerHeight:null,navOpacity:0,showStar:!1,showLocation:!0,stickyTop:126,urlParams:null,isIphone:r.isIphone,resetPageInfo:!1,isFirstOnShow:!0}),preRequestArr:["movieRequest"],lastPosition:null,isInit:!0,canPullLoad:!1,barColor:"",navType:1,navOpacity:null,isbonusBannerShow:!1,isFirstScrollTop:!0,onLoad:function(t,e){var i=this;this.options=t,this.movieId=t.movieId,this.isLogin=!(!r.$user||!r.$user.token),this.shareDialog=this.selectComponent("#shareDialog"),this.bonusBanner=this.selectComponent("#bonus-banner"),this.selectBar=this.selectComponent("#select-bar"),y.movie_id=t.movieId||"",y.custom.page_type=t.hideMovieInfo?2:1;var a=this.filterUrlParams(t);this.setData({showMovieInfo:!t.hideMovieInfo,navType:t.hideMovieInfo?2:1,urlParams:a});var n="#000000";t.hideMovieInfo||(n="#ffffff"),wx.setNavigationBarColor({frontColor:n,backgroundColor:"#ffffff"}),this.barColor=n,(t.preImg||t.preName)&&this.setData({preImg:r.img(t.preImg,220,300),preName:t.preName}),(t.day||t.date)&&(this.setData({day:t.day||t.date}),t&&t.date&&t.date.indexOf("-")>-1&&this.toast("已自动定位到活动场次",2e3)),t.triggerLocate=!0,r._forceMovieCinemaLocate?(r.checkLocationAuth().catch((function(){})).then((function(){i.initCity(t)})).catch((function(t){i.reportError(t)})),delete r._forceMovieCinemaLocate):this.initCity(t),r.on("clickSwitch",(function(){i.setData({lastCityId:r.$location.city?r.$location.city.id:1})})),r.on("selectCity",this.handleSelectCity),this.locateBanner=new d({page:this,show:!1}),this.locateBanner.render(),this.stats("view","b_0townaoh"),this.stats("view","b_movie_tbs7dsvz_mv"),this.stats("view","b_movie_1uflgxn9_mv",{custom:{page_type:t.hideMovieInfo?1:2}}),this.accessLimit=new h({page:this}),this.accessLimit.onConfirm=this.onPullDownRefresh.bind(this),wx.hideShareMenu&&wx.hideShareMenu(),this.onPullDownRefresh=this.onPullDownRefresh.bind(this),r.isIphone&&(this.onPageScroll=s.default.throttle(this.onPageScroll.bind(this),120)),r.models.location.on("locationChange",this.onPullDownRefresh),r.models.location.on("cityChange",this.onCitychange),this.setData({ci:r.$location.city?r.$location.city.id:254,optMovieId:t.movieId||""}),this.preLoadPromise=e.movieRequest;var o=r.systemInfoSync().statusBarHeight,c=r.px2rpx(o)+90-4;this.setData({stickyTop:c})},onUnload:function(){this.setData({isAssignCity:!1}),this.offCityEvent(),r.models.location.off("locationChange",this.onPullDownRefresh),r.models.location.off("cityChange",this.onCitychange),r.off("selectCity"),this.scrollTimer=null,this.timeInterval&&clearInterval(this.timeInterval)},onShow:function(){var t=this;return e(regeneratorRuntime.mark((function i(){var a,n,o;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.data.isFirstOnShow){i.next=9;break}return i.prev=1,i.next=4,r.models.location.fetch(!0);case 4:i.next=9;break;case 6:i.prev=6,i.t0=i.catch(1),t.reportError(i.t0);case 9:a=r.$location.city,n=t.data.city||{id:t.options.cityId,nm:t.options.cityName},o=!t.isLogin&&r.$user&&r.$user.token,t.getMovie(t.preLoadPromise),t.preLoadPromise=null,t.getActionList(),(!t.data.cinemas||n.id!==a.id||o||t.data.resetPageInfo)&&(t.isLogin=!(!r.$user||!r.$user.token),t.getShowDates(e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.getCinemas(!0),t.getBrandAreasItemsByDate(t.data.dates[0].date),e.next=4,t.getSelectItemsByDate(t.data.dates[0].date);case 4:case"end":return e.stop()}}),e,t)}))))),t.setData({resetPageInfo:!1,isFirstOnShow:!1}),a?(wx.showShareMenu&&wx.showShareMenu(),t.setCity(a)):wx.hideShareMenu&&wx.hideShareMenu(),t.hideSubscribe(r),t.bonusBanner&&t.bonusBanner.getBonusBannerData({movieId:t.movieId,activityCode:t.options.activityCode}).then((function(e){t.setData({isbonusBannerShow:e})}));case 20:case"end":return i.stop()}}),i,t,[[1,6]])})))()},onHide:function(){this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1})),this.closeCollect()},onTapLike:function(t){var e=this;this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1})),this.closeCollect(),r.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){var t=e.data.movie||{},i=t.id,a=t.showst;if(e.data.icm)e.dialog({title:"是否取消看过",content:"若取消看过，你的评分和讨论内容都将被删除",confirmText:"确认删除",callback:function(t,i){i.confirm&&f(e.data.wholeIcm.id).then((function(t){e.getMovie();var i=e.data.movie,a=void 0===i?{}:i;e.stats("b_0elx4l0v",{movie_id:a.id,type:"",index:"0"})})).catch((function(t){e.reportError(t)}))}});else if(void 0!==e.data.movie.id){var n={userId:r.$user.id,token:r.$user.token,type:1===e.data.movie.wishst?0:1,business:2,clientType:"touch",uuid:r.$uuidV2},o=!!n.type?"post":"delete";"post"===o&&wx.vibrateShort({});var s=e.data.movie,c=void 0===s?{}:s,l={movie_id:c.id,custom:{click_type:2}};n.type&&(l.custom.click_type=1,e.shareDialog.showDialog(e.data.movie)),e.stats("b_movie_167eel05_mc",l),n.type&&3!==e.data.movie.showst&&e.subscribeMessage(),m({method:o,movieId:i,type:n.type,showst:a}).then((function(t){(t.data||{}).id===i?(c.wishst=n.type,c.wish+=c.wishst?1:-1,e.setData({movie:c}),wx.hideToast(),wx.showToast({title:"已"+(n.type?"标记":"取消")+"想看",icon:"success",duration:1e3}),n.type&&setTimeout((function(){e.shareDialog.showLoading(e.data.movie)}),1e3)):e.toast((n.type?"标记":"取消")+"想看失败",1e3)})).catch((function(t){e.reportError(t)}))}}})},scrollToTop:function(){var t=this,e=this.data,i=e.showMovieInfo,a=e.isbonusBannerShow;if(wx.pageScrollTo&&(i||a)){var n=this.data.headerHeight;this.isFirstScrollTop?this.getHeaderInfo((function(e){e&&e.height&&(n=e.height),t.calViewPortScroll(n)})):this.calViewPortScroll(n),this.isFirstScrollTop=!1}},calViewPortScroll:function(t){var e=this,i=wx.createSelectorQuery();i.selectViewport().scrollOffset(),i.exec((function(i){if(i&&i[0]&&(i[0].scrollTop||0===i[0].scrollTop)&&(e.lastPosition=i[0].scrollTop,null!==t&&e.lastPosition<t)){var a=void 0,n=wx.getSystemInfoSync(),o=/HarmonyOS/gi.test(n.system);e.isIphone?a={scrollTop:t+.5,complete:function(){e.onPageScroll({scrollTop:t+.5||0})}}:o?(a={scrollTop:t+.5,duration:0,success:console.log,fail:console.log},setTimeout((function(){e.onPageScroll({scrollTop:t+.5||0})}),200)):(a={scrollTop:t+.5},setTimeout((function(){e.onPageScroll({scrollTop:t+.5||0})}),200)),o?setTimeout((function(){wx.pageScrollTo(a)}),80):wx.pageScrollTo(a)}}))},resetPosition:function(t){var e=this;null!==t&&(wx.pageScrollTo({scrollTop:t||0,duration:0,complete:function(){e.onPageScroll({scrollTop:t||0})}}),this.lastPosition=null)},onPageScroll:function(t){var e,i=t.scrollTop,a=this.data,n=a.navType,o=a.headerHeight,s=a.showMovieInfo,r=a.collectId;n=s?i>=o-12?2:1:2;var c="#ffffff";((e=i<2?0:Math.min((i-2)/90,1))>=.5||2===n)&&(c="#000000"),this.barColor!==c&&(wx.setNavigationBarColor({frontColor:c,backgroundColor:"#ffffff"}),this.barColor=c),n!==this.navType&&(this.setData({navType:n}),this.navType=n),e!==this.navOpacity&&(this.setData({navOpacity:e}),this.navOpacity=e),r>=0&&this.closeCollect()},dayChangeHandler:function(t){var e=t.currentTarget.dataset,i=e.date,a=e.index,n=e.next,o=this.data,s=o.dates,r=o.movie,c=void 0===r?{}:r,l=this.getNextDay(s,i);this.setData({day:i,paging:this.data.pagingMap[i]||I,dateScrollLeft:this.caculateSrollLeft(a,s),nextDay:l}),this.selectBar.closeModal(),this.getCinemas(!0),this.getBrandAreasItemsByDate(i),n&&this.stats("b_movie_7fybcx9y_mc",{movie_id:c.id}),this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1}))},movieRequest:function(t){var e=this.data.urlParams,i="/mmdb/movie/v5/"+t.movieId+".json?needCouponLabel=true&channelId="+r.channelId;return r.request().get(i).header({token:r.$user.token,channelId:r.channelId,"content-type":"application/json"}).host("api").query({ci:e&&e.cityId||(r.$location.city?r.$location.city.id:1)}).end()},getMovie:function(t){var e=this;(t||this.movieRequest(this.options)).then((function(t){if(200===t.statusCode&&t.body.data){var i=t.body.data.movie;r.title(i.nm),e.setData({movie:e.formatMovie(i),bgColor:r.getPropSafely("backgroundColor",i,w)}),e.calHeaderHeight()}})).catch((function(t){e.setData({showMovieInfo:!1,navType:2})}))},formatMovie:function(t){t.img=r.img(t.img,220,300),t.versionList=v(t.ver,4),t.source=p(t.src),t.sc&&(t.sc=t.sc.toFixed(1),t.snum&&(t.scDesc=t.snum>9999?(t.snum/1e4).toFixed(1)+"万人评":t.snum+"人评")),t.cat&&(t.cat=t.cat.split(",").slice(0,3).join(" "));var e;return e=t.globalReleased?t.sc?t.sc+"分"+t.scoreLabel:"暂无评分":t.wish?t.wish>=1e4?(t.wish/1e4).toFixed(1)+"万人想看":t.wish+"人想看":"暂无评分",t.navDesc=e,t},onImageLoaded:function(){this.setData({movieImgloaded:!0})},caculateSrollLeft:function(t,e){var i=r.rpx2px(-250);try{e.forEach((function(e,a){if(a<t){var n=e.labelResource;if(i+=r.rpx2px(216),n)if(0===n.type||n.picImg){var o=n.picImg.width||174;i+=r.rpx2px(o/3*2)}else if(1===n.type){var s=0;n.desc&&(s+=n.desc.length),n.content&&(s+=n.content.length+1),i+=r.rpx2px(20*s+18)}}}))}catch(t){}return i},getShowDates:function(t){var e=this,i=this.data.urlParams,n=r.$location,o=r.$user;r.request().get("/mmcs/cinema/item/movie/showdays.json").query({cityId:i&&i.cityId||(n.city?n.city.id:1),movieId:this.movieId,channelId:r.channelId}).header({token:o.token}).host("api").ta().end().then((function(i){if(200===i.statusCode&&i.body.success&&i.body.data){var n=i.body.data.dates,o=n.map((function(t){return t.date})),s=e.data.day,r=void 0;-1===(r=o.indexOf(s))&&(s=a(o,1)[0],r=0);var c=e.getNextDay(n,s);e.setData({dates:n,day:s,dateScrollLeft:e.caculateSrollLeft(r,n),nextDay:c,noDate:!1}),t()}else e.setData({dates:e.data.dates||[],noDate:!0,cinemas:[]}),e.selectBar.resetSelectedItems(!0),e.selectBar.setSelectedItemEmpty()})).catch((function(t){var i=h.getAttachFromError(t);if(i)return e.accessLimit.render(i),void e.accessLimit.show();t&&"previous request is not complete"===t.message||(e.setData({dates:e.data.dates||[],noDate:!0}),e.handleError(t,"page"))}))},getCinemas:function(){var t=this,i=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return e(regeneratorRuntime.mark((function e(){var o,s,c,l,d,u,m,v,f,p,g;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.data,s=o.day,c=o.pagingMap,l=o.urlParams,d=r.$location,u=r.$user,t.isInit&&l&&(t.isInit=!1,t.selectBar.setSelectedItems(l)),t.checkIsFilter(),m=t.selectBar.data.selectedItems,v=t.formatFilterParams(m),f=c[s]||I,a||(f=I,t.loading(i)),p=n({cityId:l&&l.cityId||(d.city?d.city.id:1),movieId:t.movieId,channelId:r.channelId,showDate:s||"",offset:f.offset,limit:f.limit,client:"iphone",utm_medium:"wechat_small_program"},v,{sort:v.sort||"default"}),!d||!d.latitude){e.next=15;break}p.lng=d.longitude,p.lat=d.latitude,e.next=25;break;case 15:return g=void 0,e.prev=16,e.next=19,r.models.location.fetch(!0);case 19:g=e.sent,e.next=24;break;case 22:e.prev=22,e.t0=e.catch(16);case 24:g&&g.latitude&&(p.lng=d.longitude,p.lat=d.latitude);case 25:t.closeCollect(),r.request().get("/mmcs/cinema/movie/cinemas.json").query(p).header({token:r.$user.token}).host("api").ta().serial().header({token:u.token}).end().then((function(e){if(t.loading(!1),t.canPullLoad=!0,200===e.statusCode&&e.body.data){var i=e.body.data,n=t.data.cinemas||[],o=t.formatCinemas(i.cinemas);if(0===(n=n.length&&a?n.concat(o):o).length&&t.data.nextDay&&!t.data.isFirstEnter){t.timeInterval&&(t.timeInterval=null),t.setData({isFirstEnter:!0,showSkipText:!0,showSkipTime:3});var r=3;t.timeInterval=setInterval((function(){if(t.setData({showSkipTime:r}),0===r){clearInterval(t.timeInterval);var e={currentTarget:{dataset:{}}};e.currentTarget.dataset={index:1,date:t.data.nextDay.date},t.dayChangeHandler(e),t.setData({showSkipText:!1})}r--}),1e3)}i.paging.offset+=i.paging.limit,t.data.pagingMap[s]=i.paging,t.setData({cinemas:n,paging:i.paging,cinemaLength:n.length,showError:!1,collectId:-999,notice:i.notice,isFirstEnter:!0})}else 200===e.statusCode&&108===e.body.code?t.setData({cinemas:[]}):t.setData({cinemas:[],showError:!0})})).catch((function(e){if(t.canPullLoad=!0,t.loading(!1),!a){var i=h.getAttachFromError(e);if(i)return t.accessLimit.render(i),void t.accessLimit.show();if(e&&"previous request is not complete"===e.message)return;t.setData({cinemas:[],showError:!0})}t.handleError(e,a?void 0:"page")}));case 27:case"end":return e.stop()}}),e,t,[[16,22]])})))()},tapShow:function(e){var i=e.currentTarget.dataset,a=i.seqno,n=i.cinemaid,o=i.index,s=i.item,c=this.selectBar.data.selectedItems,l=1;this.data.isFilter&&(l=2),this.setTag("movie",t({},this.val_cid,{bid:"b_movie_qzs1frge_mc",movie_id:this.movieId,cinemaid:n,click_type:l,index:o,item:c||{},label:s.userFeature,seq_number:a,tag_name:s.tagName||[]})),this.stats("b_movie_qzs1frge_mc",{custom:{click_type:l,item:c||{},label:s.userFeature,seq_number:a,tag_name:s.tagName||[]},cinemaid:n,movie_id:this.movieId,index:o}),r.goto("/pages/cinemasub/seat?seqNo="+a)},formatDates:function(t){return t.map((function(t){var e={isPredate:t.isPredate,day:t.date,text:new c(t.date).toString("EM月d日")};return t.labelResource&&(e.labelResource=t.labelResource),e}))},formatCinemas:function(t){var e=r.$location;return t.map((function(t){return e.locationCity&&e.city?parseFloat(t.distance)<1&&(t.distance=1e3*parseFloat(t.distance)+"m"):delete t.distance,t.cinemaLabelResource&&t.cinemaLabelResource.length&&(t.tagName=t.cinemaLabelResource.map((function(t){return t.desc}))),t}))},getSelectItemsByDate:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.selectBar.getSelectItems(i.movieId,t);case 2:case"end":return e.stop()}}),e,i)})))()},getBrandAreasItemsByDate:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.selectBar.getBrandAreaItems({movieId:i.movieId,showDate:t});case 2:case"end":return e.stop()}}),e,i)})))()},onPullDownRefresh:function(){var t=this;if(this.canPullLoad){this.getMovie(),this.getActionList(),this.getShowDates((function(){t.getCinemas(!1),t.getBrandAreasItemsByDate(t.data.dates[0].date),t.getSelectItemsByDate(t.data.dates[0].date)})),this.bonusBanner&&this.bonusBanner.getBonusBannerData({movieId:this.movieId,activityCode:this.options.activityCode}).then((function(e){t.setData({isbonusBannerShow:e})})),this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1}));var e=this.data.movie,i=void 0===e?{}:e;this.stats("b_movie_ce0jxdzr_mc",{movie_id:i.id})}},onReachBottom:function(){var t=this.data,e=t.day;(t.pagingMap[e]||I).hasMore&&this.getCinemas(!1,!0)},onShareAppMessage:function(e){var i=this.data,a=i.day,s=i.movie,c=void 0===s?{}:s,l=r.$location.city,d=void 0===l?{}:l;this.options.scene=void 0;var h={cityId:d.id||"",cityName:d.nm||""};if("menu"==e.from&&(this.setTag("movie",t({},this.val_cid,{bid:"b_movie_czohae9d_mc",movie_id:c.id})),this.stats("b_movie_czohae9d_mc",{movie_id:c.id,cinemaid:""})),this.shareImageUrl&&"button"===e.from&&"share-btn"===r.getPropSafely("dataset.type",e.target)){var u=r.$user.nickName||r.getPropSafely("wxUserInfo.userInfo.nickName",r.$user),m="pages/cinemasub/movie?"+r.shareParams(n({},this.options,{day:a},h));return this.stats("b_movie_ucmzib4d_mc"),{title:u+"想看了《"+this.data.movie.nm+"》,快来看看吧",imageUrl:this.shareImageUrl,path:(0,o.forwardShareURL)(m,{lstype:"wechat"})}}this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1}));var v="/pages/cinemasub/movie?"+r.shareParams(n({},this.options,{day:a},h)),f="pages/movie/index?redirect="+(v=encodeURIComponent(v));return{title:this.data.movie.nm?"《"+this.data.movie.nm+"》上映啦，赶紧抢票吧！":"影片上映啦，赶紧抢票吧！",desc:"猫眼小程序特惠选座，一起看电影吧",path:f}},setShareImage:function(t){this.shareImageUrl=t.detail.url},showSettingDialog:function(){var t=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){t.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){t.ensureDialog.hide()}}]})},subscribeMessage:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.requestSubscribeMessage({tplKey:"wish",scene:"",biz:"media",isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(t){return t})).then((function(e){e.success&&e.oneMoreAccept&&"single"===e.type&&t.toast("影片上映前会通知您～")}));case 2:e.sent;case 3:case"end":return e.stop()}}),e,t)})))()},imgLoadError:function(t){this.setData({tagImgShow:!1})},tapItem:function(e){var i=e.currentTarget.dataset,a=i.item,n=i.index,o=this.selectBar.data.selectedItems,s=1;this.data.isFilter&&(s=2),this.setTag("movie",t({},this.val_cid,{bid:"b_movie_t0uvh3uy_mc",movie_id:this.movieId,cinemaid:a.id,click_type:s,index:n,item:o||{},label:a.userFeature,tag_name:a.tagName||[]})),this.stats("b_movie_t0uvh3uy_mc",{custom:{click_type:s,item:o||{},label:a.userFeature,tag_name:a.tagName||[]},cinemaid:a.id,movie_id:this.movieId,index:n})},getActionList:function(){var t=this;g(this.options.movieId,3).then((function(e){var i=(e.data||{}).actionList,a=void 0===i?[]:i;a.length&&((a=a.slice(0,1)).forEach((function(t){t.url=t.jumpUrl})),t.setData({actionList:a}),t.calHeaderHeight())})).catch((function(e){t.reportError(e)}))},getHeaderInfo:function(t){var e=wx.createSelectorQuery().in(this);e.select("#header-container").boundingClientRect(),e.exec((function(e){var i=e[0];t&&"function"==typeof t&&t(i)}))},showCollectModal:function(t){var e=this,i=t.currentTarget.dataset.item;this.setData({collectId:i.id,starX:null,starY:null},(function(){e.showModalAnimation()})),this.stats("view","b_movie_nezpnffo_mv",{cinemaid:i.id})},closeCollect:function(){this.closeModalAnimation()},showModalAnimation:function(){var t=this,e=wx.createAnimation({duration:300,timingFunction:"ease"});e.opacity(1).step(),this.setData({modalAnimation:e.export()},(function(){var e=wx.createSelectorQuery().in(t);e.select("#j-collect").boundingClientRect(),e.exec((function(e){var i=e[0],a=void 0,n=void 0;i&&(a=i.left,n=i.top),t.setData({starX:a,starY:n},(function(){var e=wx.createAnimation({duration:0,timingFunction:"ease"}),i=r.rpx2px(36);e.left(a).top(n).width(i).height(i).step(),t.setData({starAnimation:e.export()})}))}))}))},closeModalAnimation:function(){var t=wx.createAnimation({duration:100,timingFunction:"ease"});t.opacity(0).step(),this.setData({modalAnimation:t.export(),collectId:-999})},handleCollect:function(t){var e=this,i=r.$user,a=t.currentTarget.dataset,n=a.id,o=a.type,s=a.index,c="/mmcs/cinema/collect.json",l=1;"cancel"===o&&(c="/mmcs/cinema/cancelCollect.json",l=0),r.request().post(c).send({cinemaId:n,userid:i.userId,channelId:r.channelId}).header({token:i.token}).host("api").ta().end().then((function(t){t.body&&t.body.success?(e.closeCollect(s),1===l?e.starMoveAnimation(s,(function(){e.setCollectStatus(n,l),e.toast(t.body&&t.body.data,1500)})):(e.setCollectStatus(n,l),e.toast(t.body&&t.body.data,1500))):e.toast(t.body&&t.body.errMsg||"操作失败，请重试",1500)})).catch((function(t){e.toast("操作失败，请重试",1500)})),this.stats("b_movie_nezpnffo_mc",{type:1===l?1:2,cinemaid:n})},setCollectStatus:function(t,e){var i=this.data.cinemas;i.forEach((function(i){i.id===t&&(i.userFeature=e)})),this.setData({cinemas:i})},starMoveAnimation:function(t,e){var i=this,a=wx.createSelectorQuery().in(this);a.select("#j-cinema-"+t).boundingClientRect(),a.exec((function(t){var a=t[0],n=void 0,o=void 0;if(a){var s=r.rpx2px(4),c=r.rpx2px(30);n=a.right-c,o=a.top+s}i.setData({showStar:!0},(function(){var t=i.data,a=t.starX,s=t.starY,c=wx.createAnimation({duration:600,timingFunction:"linear"}),l=r.rpx2px(20),d=n-a,h=o-s;c.left(a+d/5).top(s+2*h/5).width(l).height(l).step({duration:120}),c.left(a+2*d/5).top(s+3*h/5).width(l).height(l).step({duration:120}),c.left(a+3*d/5).top(s+4*h/5).width(l).height(l).step({duration:120}),c.left(a+4*d/5).top(s+9*h/10).width(l).height(l).step({duration:120}),c.left(n).top(o).width(l).height(l).step({duration:120}),i.setData({starAnimation:c.export()},(function(){setTimeout((function(){e&&"function"==typeof e&&e(),i.setData({showStar:!1})}),400)}))}))}))},checkIsFilter:function(){for(var t=!1,e=this.selectBar.data.selectedItems,i=Object.keys(e),a=0;a<i.length;a++)if(b[i[a]]!==e[i[a]]){t=!0;break}this.setData({isFilter:t})},getNextDay:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments[1],i=null,a=t.findIndex((function(t){return t.date===e}));return-1!==a&&t.length-1>a&&((i=t[a+1]).index=a+1),i},resetFilter:function(){this.selectBar.resetSelectedItems(),this.getCinemas(!0),this.stats("b_movie_jkgicq69_mc",{movie_id:this.data.movie&&this.data.movie.id||""})},formatFilterParams:function(t){for(var e={},i=Object.keys(t),a=0;a<i.length;a++)b[i[a]]!==t[i[a]]&&(e[i[a]]=t[i[a]]);for(var n in e)x.includes(n)&&(e[n]=JSON.stringify(e[n]));return t.cityId&&(e.cityId=t.cityId),e.showStartTime||(e.showStartTime="00:00"),e.showEndTime||(e.showEndTime="24:00"),e},filterUrlParams:function(t){var e={};if(t&&t.filters)try{e=JSON.parse(decodeURIComponent(t.filters))}catch(t){this.reportError(t)}return e.cityName&&this.setData({isAssignCity:!0}),Object.keys(e).length?e:null},refreshCinemas:function(){this.getCinemas(!0)},calHeaderHeight:function(){var t=this;setTimeout((function(){t.getHeaderInfo((function(e){var i;i=e&&e.height?e.height:r.rpx2px(444),t.setData({headerHeight:i})}))}),100)},onCitychange:function(t){var e=this,i=this.data.urlParams;this.selectBar.resetSelectedItems(!0),!this.isInit&&i&&this.setData({urlParams:null,isAssignCity:!1}),this.selectBar.closeModal(),this.getShowDates((function(){e.getCinemas(),e.getBrandAreasItemsByDate(e.data.dates[0].date),e.getSelectItemsByDate(e.data.dates[0].date)})),this.getActionList(),this.bonusBanner&&this.bonusBanner.getBonusBannerData({movieId:this.movieId,activityCode:this.options.activityCode})},handleSelectCity:function(t){this.data.urlParams&&this.data.lastCityId===(t&&t.id)&&(this.selectBar.closeModal(),this.setData({urlParams:null,isAssignCity:!1,resetPageInfo:!0,day:null,lastCityId:null}),this.selectBar.resetSelectedItems(!0),this.selectBar.setSelectedItemEmpty())},doRefresh:function(){this.resetPosition(0),this.getCinemas()},onToggleSelectBar:function(t){this.timeInterval&&(clearInterval(this.timeInterval),this.timeInterval=null,this.setData({showSkipText:!1}));var e=t.detail,i=e.showModal,a=e.index,n=(e.isCancel,!0),o=!1;i?(this.scrollToTop(),n=!1,0===a&&(o=!0)):this.checkIsFilter(),this.setData({showLocation:n,hideBottomLine:o}),this.closeCollect()}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/movie.js'});require("pages/cinemasub/movie.js");$gwx28_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_15 || [];
function gz$gwx28_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isPageContainerShow']])
Z([[7],[3,'regions']])
Z([3,'hidePriceDetail'])
Z([a,[3,'seat-block '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z([3,'width:100%'])
Z([[10],[[7],[3,'rain']]])
Z([3,'rain'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showRemind']],[[2,'!'],[[7],[3,'showGuide']]]],[[2,'!'],[[7],[3,'showLayer']]]])
Z([3,'info-block'])
Z([[2,'?:'],[[7],[3,'showGuide']],[1,'z-index: 10000; width: 100%; position: relative; border-bottom: none;'],[1,'width: 100%']])
Z([[2,'&&'],[[6],[[7],[3,'shareSeat']],[3,'canShare']],[[2,'!'],[[7],[3,'isWxVideo']]]])
Z([[10],[[7],[3,'shareSeat']]])
Z([3,'share-invoker'])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'newSeatMixLegends']],[3,'length']],[1,1]],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'guest']],[[2,'!=='],[[6],[[7],[3,'shareSeat']],[3,'status']],[1,0]]]]])
Z([[6],[[7],[3,'seatData']],[3,'newSeatMixLegends']])
Z([3,'seat-section-item'])
Z([[6],[[7],[3,'item']],[3,'sectionPrice']])
Z([[6],[[7],[3,'item']],[3,'sectionActivity']])
Z([[6],[[7],[3,'progress']],[3,'showProgress']])
Z([[10],[[7],[3,'progress']]])
Z([3,'cash-back-progress'])
Z([3,'scroll'])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([[7],[3,'translateX']])
Z([[7],[3,'translateY']])
Z([[7],[3,'allowScroll']])
Z(z[27])
Z([a,[3,'height: 65vh; position: relative;'],[[2,'?:'],[[2,'&&'],[[7],[3,'isIphone']],[[7],[3,'gpuSpeed']]],[1,'will-change:scroll-position;'],[1,'']]])
Z([[2,'?:'],[[7],[3,'forbidEnterScale']],[1,''],[1,'setOrigin']])
Z([3,'item'])
Z([[6],[[7],[3,'scaleInfo']],[3,'scaleTo']])
Z([3,'1'])
Z([[6],[[6],[[7],[3,'regions']],[1,0]],[3,'regionName']])
Z([a,[3,'-webkit-transform: scale('],z[32],[3,'); -webkit-transform-origin: '],[[7],[3,'originX']],[3,'% '],[[7],[3,'originY']],[3,'%; transition: -webkit-transform '],[[2,'?:'],[[7],[3,'forbidEnterScale']],[1,'0'],[1,'0.5']],[3,'s; position: absolute; top: '],[[2,'-'],[[6],[[7],[3,'scaleInfo']],[3,'seatTop']]],[3,'px; padding-right: '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'regions']],[3,'length']],[1,1]],[[2,'/'],[1,37],[[6],[[7],[3,'scaleInfo']],[3,'scaleTo']]],[1,0]],[3,'px; left: '],[[2,'-'],[[6],[[7],[3,'scaleInfo']],[3,'seatLeft']]],[3,'px;'],[[2,'?:'],[[2,'&&'],[[7],[3,'isIphone']],[[7],[3,'gpuSpeed']]],[1,'will-change:transform;'],[1,'']]])
Z([[6],[[7],[3,'seatData']],[3,'hallName']])
Z([3,'section'])
Z([a,[3,'padding-left: '],[[2,'/'],[[2,'-'],[[2,'-'],[[7],[3,'seatWidth']],[[7],[3,'seatPaddingRight']]],[[6],[[6],[[7],[3,'regions']],[[7],[3,'selectRegionIndex']]],[3,'regionWidth']]],[1,2]],[3,'px']])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'seatData']],[3,'recommendation']],[3,'bestArea']],[1,null]],[[2,'==='],[[7],[3,'selectRegionIndex']],[1,0]]])
Z([3,'i'])
Z([3,'rows'])
Z([[6],[[6],[[7],[3,'regions']],[[7],[3,'selectRegionIndex']]],[3,'rows']])
Z([3,'j'])
Z([3,'seat'])
Z([[6],[[7],[3,'rows']],[3,'seats']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'seat']],[3,'seatStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seatType']],[1,'N']]])
Z([[2,'&&'],[[6],[[7],[3,'shareSeat']],[3,'role']],[[6],[[7],[3,'seat']],[3,'showAvatar']]])
Z([[2,'=='],[[6],[[7],[3,'seat']],[3,'seatStatus']],[1,0]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seatStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seatStatus']],[1,3]]])
Z(z[47])
Z([[2,'==='],[[6],[[7],[3,'seat']],[3,'seatStatus']],[1,4]])
Z(z[47])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'seat']],[3,'seatType']],[1,'L']],[[2,'=='],[[6],[[7],[3,'seat']],[3,'seatType']],[1,'R']]])
Z(z[47])
Z([3,'buy-block'])
Z([[2,'&&'],[[7],[3,'regions']],[[2,'>'],[[6],[[7],[3,'regions']],[3,'length']],[1,1]]])
Z([a,[3,'floor-switch '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'regions']],[3,'length']],[1,2]],[1,'floor-switch-short'],[1,'']]])
Z([a,[3,'left: 86.1vw; top: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'-'],[1,117]],[[2,'-'],[1,127]]],z[38][3]])
Z([3,'scroll-wrapper'])
Z([[2,'&&'],[[7],[3,'showRedBar']],[[2,'!'],[[7],[3,'needMoveCircle']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'selectRegionIndex']],[1,1]],[[7],[3,'needMoveCircle']]])
Z([3,'mantle'])
Z([[7],[3,'moreTopFloor']])
Z([[7],[3,'morebottomFloor']])
Z([3,'showLayer'])
Z([3,'formSubmit'])
Z([3,'form'])
Z([3,'true'])
Z(z[8])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seatData']],[3,'notice']],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[3,'length']],[1,0]]],[[7],[3,'showNoticeSwiper']]])
Z([3,'showNotice'])
Z([3,'notice-swiper-container'])
Z([[2,'&&'],[[6],[[7],[3,'seatData']],[3,'notice']],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[3,'length']],[1,1]],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[1,0]],[3,'detail']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'noticeMaxLength']]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seatData']],[3,'notice']],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'showNoticeSwiper']]]])
Z(z[74])
Z([3,'movie-info middle'])
Z([[2,'?:'],[[6],[[7],[3,'shareSeat']],[3,'canShare']],[1,'justify-content: space-between;'],[1,'']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'guest']],[[2,'>='],[[6],[[6],[[7],[3,'seatData']],[3,'relatedShow']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seatData']],[3,'labelResource']],[[6],[[6],[[7],[3,'seatData']],[3,'labelResource']],[3,'length']]],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'labelResource']],[1,0]],[3,'picImg']]],[[6],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'labelResource']],[1,0]],[3,'picImg']],[3,'url']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'guest']],[[7],[3,'isShowTimeList']]])
Z([3,'switchTimeScroll'])
Z([3,'time-list'])
Z([1,true])
Z(z[82])
Z([[7],[3,'switchTimeScrollLength']])
Z([[7],[3,'scrollWithAnimate']])
Z(z[68])
Z([3,'idx'])
Z([[6],[[7],[3,'seatData']],[3,'relatedShow']])
Z([3,'seqNo'])
Z([3,'switchTime'])
Z([a,[3,'time-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'full']],[1,'fobid-time'],[1,'']]])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'seqNo']])
Z(z[83])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'seqNo']],[[6],[[7],[3,'seatData']],[3,'seqNo']]],[1,'time-item-selected'],[1,'']])
Z([3,'price'])
Z([[6],[[7],[3,'item']],[3,'full']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'pref']])
Z([[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'guest']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'recommendSeats']],[3,'length']],[1,0]],[[7],[3,'isShowRecommend']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'status']],[1,0]]])
Z(z[88])
Z([3,'selectedItem'])
Z([[7],[3,'selectedData']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedItem']],[3,'userId']],[[7],[3,'userId']]],[1,'handleCancelSeat'],[1,'']])
Z([a,[3,'selected-seats '],[[2,'?:'],[[2,'=='],[[7],[3,'idx']],[1,3]],[1,'selected-seats-last'],[1,'']],[3,' share-seat']])
Z([[6],[[7],[3,'selectedItem']],[3,'columnId']])
Z([[6],[[7],[3,'selectedItem']],[3,'seatNo']])
Z([[6],[[7],[3,'selectedItem']],[3,'regionId']])
Z([[6],[[7],[3,'selectedItem']],[3,'rowNum']])
Z([[6],[[7],[3,'selectedItem']],[3,'sectionId']])
Z([a,[3,'background-color:'],[[7],[3,'cancelColor']]])
Z([[6],[[6],[[7],[3,'desc']],[[7],[3,'idx']]],[3,'price']])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'desc']],[[7],[3,'idx']]],[3,'activity']]]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'shareSeat']],[3,'status']],[1,0]],[[2,'==='],[[6],[[7],[3,'selectedItem']],[3,'userId']],[[7],[3,'userId']]]])
Z([[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]])
Z([a,[3,'buy-seatinfo-wrapper'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'recommendSeats']],[3,'length']],[1,0]],[[7],[3,'isShowRecommend']]],[1,' buy-seatinfo-wrapper-recommend'],[1,'']],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[1,' buy-seatinfo-wrapper-selected'],[1,'']]])
Z(z[102])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'shareSeat']],[3,'role']]]])
Z([[2,'&&'],[[6],[[7],[3,'seatsPriceDetails']],[3,'length']],[[7],[3,'seatsPriceDetailsDisplay']]])
Z([3,'showPriceDetail'])
Z([3,'price-detail'])
Z([[7],[3,'showPriceDetail']])
Z([3,'seatsPriceDetail'])
Z([[7],[3,'seatsPriceDetails']])
Z([3,'sectionName'])
Z([[6],[[7],[3,'seatsPriceDetail']],[3,'display']])
Z([3,'section-price-info'])
Z([3,'detail'])
Z([[6],[[7],[3,'seatsPriceDetail']],[3,'detail']])
Z([3,'index'])
Z([[6],[[7],[3,'detail']],[3,'activity']])
Z([[6],[[7],[3,'seatsPriceDetails']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[88])
Z(z[105])
Z(z[106])
Z([3,'handleCancelSeat'])
Z([a,z[108][1],z[108][2]])
Z(z[109])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[113])
Z([a,z[114][1],z[114][2]])
Z(z[115])
Z(z[116])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'host']]])
Z(z[129])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[88])
Z(z[105])
Z(z[106])
Z(z[139])
Z([a,z[108][1],z[108][2],z[108][3]])
Z(z[109])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[113])
Z([a,z[114][1],z[114][2]])
Z(z[115])
Z(z[116])
Z([[2,'!'],[[2,'!'],[[7],[3,'activityContent']]]])
Z([3,'activity-content'])
Z([[7],[3,'showActivity']])
Z(z[169])
Z(z[101])
Z([a,[3,'submit-block '],[[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'iphonex-submit-block'],[1,'']]])
Z([[7],[3,'isFullSeat']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'status']],[1,0]],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'shareSeat']],[3,'needGuestConfirm']]],[[2,'==='],[[6],[[6],[[7],[3,'shareSeat']],[3,'guestSeats']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'buyNumLimit']]]],[[2,'>'],[[6],[[6],[[7],[3,'shareSeat']],[3,'guestSeats']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'buyNumLimit']]]]])
Z([3,'onGetPhoneNumber'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'mobileValid']]],[[2,'!'],[[7],[3,'hasShownAuth']]]],[1,''],[1,'submitOrder']])
Z([3,'submit flex'])
Z([3,'submit'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'mobileValid']]],[[2,'!'],[[7],[3,'hasShownAuth']]]],[1,'getPhoneNumber'],[1,'']])
Z([[7],[3,'couponInfo']])
Z([a,z[172][1],z[172][2]])
Z(z[173])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'selectedData']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'buyNumLimit']]]])
Z(z[175])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'mobileValid']]],[[2,'!'],[[7],[3,'hasShownAuth']]]],[1,''],[1,'submitOrderCheck']])
Z(z[177])
Z([[7],[3,'cinemaId']])
Z([[7],[3,'checkedSeats']])
Z([[6],[[7],[3,'seatData']],[3,'seqNo']])
Z(z[178])
Z(z[179])
Z(z[180])
Z([[6],[[7],[3,'seatData']],[3,'image']])
Z([[7],[3,'showGif']])
Z([[7],[3,'showSeatGif']])
Z(z[44])
Z([3,'closeDynamicModal'])
Z([[7],[3,'myNotify']])
Z([[10],[[7],[3,'MobileConfirm']]])
Z([3,'mobile-confirm'])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'shareSeat']],[3,'canShare']],[[6],[[7],[3,'shareSeat']],[3,'showModal']]],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'modalShowCount']],[1,0]]])
Z(z[11])
Z([3,'share-modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_15=true;
var x=['./pages/cinemasub/seat.wxml','../../tpl/mobile-confirm.wxml','../../tpl/access-limit.wxml','./tpl/_rain.wxml','./tpl/_cash-back-progress.wxml','./tpl/_share-seat.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_15_1()
var cPL=e_[x[0]].i
var hQL=e_[x[0]].j
_ai(cPL,x[1],e_,x[0],1,1)
_ai(cPL,x[2],e_,x[0],1,46)
_ai(cPL,x[3],e_,x[0],1,89)
_ai(cPL,x[4],e_,x[0],1,121)
_ai(cPL,x[5],e_,x[0],1,167)
var oRL=_v()
_(r,oRL)
if(_oz(z,0,e,s,gg)){oRL.wxVkey=1
}
var cSL=_v()
_(r,cSL)
if(_oz(z,1,e,s,gg)){cSL.wxVkey=1
var bYL=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var x1L=_v()
_(bYL,x1L)
var o2L=_oz(z,6,e,s,gg)
var f3L=_gd(x[0],o2L,e_,d_)
if(f3L){
var c4L=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
x1L.wxXCkey=3
f3L(c4L,c4L,x1L,gg)
gg.f=cur_globalf
}
else _w(o2L,x[0],1,552)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,7,e,s,gg)){oZL.wxVkey=1
}
var h5L=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,10,e,s,gg)){o6L.wxVkey=1
var l9L=_v()
_(o6L,l9L)
var a0L=_oz(z,12,e,s,gg)
var tAM=_gd(x[0],a0L,e_,d_)
if(tAM){
var eBM=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
l9L.wxXCkey=3
tAM(eBM,eBM,l9L,gg)
gg.f=cur_globalf
}
else _w(a0L,x[0],1,1354)
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,13,e,s,gg)){c7L.wxVkey=1
var bCM=_v()
_(c7L,bCM)
var oDM=function(oFM,xEM,fGM,gg){
var hIM=_n('view')
_rz(z,hIM,'class',15,oFM,xEM,gg)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,16,oFM,xEM,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(hIM,cKM)
if(_oz(z,17,oFM,xEM,gg)){cKM.wxVkey=1
}
oJM.wxXCkey=1
cKM.wxXCkey=1
_(fGM,hIM)
return fGM
}
bCM.wxXCkey=2
_2z(z,14,oDM,e,s,gg,bCM,'item','index','')
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,18,e,s,gg)){o8L.wxVkey=1
}
var oLM=_v()
_(h5L,oLM)
var lMM=_oz(z,20,e,s,gg)
var aNM=_gd(x[0],lMM,e_,d_)
if(aNM){
var tOM=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oLM.wxXCkey=3
aNM(tOM,tOM,oLM,gg)
gg.f=cur_globalf
}
else _w(lMM,x[0],1,2591)
o6L.wxXCkey=1
c7L.wxXCkey=1
o8L.wxXCkey=1
_(bYL,h5L)
var ePM=_mz(z,'scroll-view',['bindscroll',21,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'scrollLeft',4,'scrollTop',5,'scrollX',6,'scrollY',7,'style',8],[],e,s,gg)
var bQM=_mz(z,'view',['bindtransitionend',30,'class',1,'data-scaleto',2,'data-sectionid',3,'data-sectionname',4,'style',5],[],e,s,gg)
var oRM=_v()
_(bQM,oRM)
if(_oz(z,36,e,s,gg)){oRM.wxVkey=1
}
var xSM=_mz(z,'view',['class',37,'style',1],[],e,s,gg)
var oTM=_v()
_(xSM,oTM)
if(_oz(z,39,e,s,gg)){oTM.wxVkey=1
}
var fUM=_v()
_(xSM,fUM)
var cVM=function(oXM,hWM,cYM,gg){
var l1M=_v()
_(cYM,l1M)
var a2M=function(e4M,t3M,b5M,gg){
var x7M=_v()
_(b5M,x7M)
if(_oz(z,46,e4M,t3M,gg)){x7M.wxVkey=1
var o8M=_v()
_(x7M,o8M)
if(_oz(z,47,e4M,t3M,gg)){o8M.wxVkey=1
}
o8M.wxXCkey=1
}
else if(_oz(z,48,e4M,t3M,gg)){x7M.wxVkey=2
}
else if(_oz(z,49,e4M,t3M,gg)){x7M.wxVkey=3
var f9M=_v()
_(x7M,f9M)
if(_oz(z,50,e4M,t3M,gg)){f9M.wxVkey=1
}
f9M.wxXCkey=1
}
else if(_oz(z,51,e4M,t3M,gg)){x7M.wxVkey=4
var c0M=_v()
_(x7M,c0M)
if(_oz(z,52,e4M,t3M,gg)){c0M.wxVkey=1
}
c0M.wxXCkey=1
}
else if(_oz(z,53,e4M,t3M,gg)){x7M.wxVkey=5
var hAN=_v()
_(x7M,hAN)
if(_oz(z,54,e4M,t3M,gg)){hAN.wxVkey=1
}
hAN.wxXCkey=1
}
x7M.wxXCkey=1
return b5M
}
l1M.wxXCkey=2
_2z(z,45,a2M,oXM,hWM,gg,l1M,'seat','j','')
return cYM
}
fUM.wxXCkey=2
_2z(z,42,cVM,e,s,gg,fUM,'rows','i','')
oTM.wxXCkey=1
_(bQM,xSM)
oRM.wxXCkey=1
_(ePM,bQM)
_(bYL,ePM)
var oBN=_n('view')
_rz(z,oBN,'class',55,e,s,gg)
var cCN=_v()
_(oBN,cCN)
if(_oz(z,56,e,s,gg)){cCN.wxVkey=1
var lEN=_mz(z,'view',['class',57,'style',1],[],e,s,gg)
var aFN=_n('view')
_rz(z,aFN,'class',59,e,s,gg)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,60,e,s,gg)){tGN.wxVkey=1
}
var eHN=_v()
_(aFN,eHN)
if(_oz(z,61,e,s,gg)){eHN.wxVkey=1
}
tGN.wxXCkey=1
eHN.wxXCkey=1
_(lEN,aFN)
var bIN=_n('view')
_rz(z,bIN,'class',62,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,63,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,64,e,s,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
_(lEN,bIN)
_(cCN,lEN)
}
var oDN=_v()
_(oBN,oDN)
if(_oz(z,65,e,s,gg)){oDN.wxVkey=1
}
var oLN=_mz(z,'form',['bindsubmit',66,'class',1,'reportSubmit',2],[],e,s,gg)
var hON=_n('view')
_rz(z,hON,'class',69,e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,70,e,s,gg)){oPN.wxVkey=1
var tUN=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,73,e,s,gg)){eVN.wxVkey=1
}
eVN.wxXCkey=1
_(oPN,tUN)
}
var cQN=_v()
_(hON,cQN)
if(_oz(z,74,e,s,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(hON,oRN)
if(_oz(z,75,e,s,gg)){oRN.wxVkey=1
}
var bWN=_mz(z,'view',['class',76,'style',1],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,78,e,s,gg)){oXN.wxVkey=1
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,79,e,s,gg)){xYN.wxVkey=1
}
oXN.wxXCkey=1
xYN.wxXCkey=1
_(hON,bWN)
var lSN=_v()
_(hON,lSN)
if(_oz(z,80,e,s,gg)){lSN.wxVkey=1
var oZN=_mz(z,'scroll-view',['bindscroll',81,'class',1,'enableFlex',2,'id',3,'scrollLeft',4,'scrollWithAnimation',5,'scrollX',6],[],e,s,gg)
var f1N=_v()
_(oZN,f1N)
var c2N=function(o4N,h3N,c5N,gg){
var l7N=_mz(z,'view',['bindtap',91,'class',1,'data-index',2,'data-seqno',3,'enableFlex',4,'id',5],[],o4N,h3N,gg)
var a8N=_n('view')
_rz(z,a8N,'class',97,o4N,h3N,gg)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,98,o4N,h3N,gg)){t9N.wxVkey=1
}
else if(_oz(z,99,o4N,h3N,gg)){t9N.wxVkey=2
var e0N=_v()
_(t9N,e0N)
if(_oz(z,100,o4N,h3N,gg)){e0N.wxVkey=1
}
e0N.wxXCkey=1
}
else{t9N.wxVkey=3
}
t9N.wxXCkey=1
_(l7N,a8N)
_(c5N,l7N)
return c5N
}
f1N.wxXCkey=2
_2z(z,89,c2N,e,s,gg,f1N,'item','idx','seqNo')
_(lSN,oZN)
}
var aTN=_v()
_(hON,aTN)
if(_oz(z,101,e,s,gg)){aTN.wxVkey=1
var bAO=_n('view')
var oBO=_v()
_(bAO,oBO)
if(_oz(z,102,e,s,gg)){oBO.wxVkey=1
}
else if(_oz(z,103,e,s,gg)){oBO.wxVkey=2
var xCO=_v()
_(oBO,xCO)
var oDO=function(cFO,fEO,hGO,gg){
var cIO=_mz(z,'view',['catchtap',107,'class',1,'data-column',2,'data-no',3,'data-region',4,'data-row',5,'data-section',6,'style',7],[],cFO,fEO,gg)
var oJO=_v()
_(cIO,oJO)
if(_oz(z,115,cFO,fEO,gg)){oJO.wxVkey=1
var aLO=_v()
_(oJO,aLO)
if(_oz(z,116,cFO,fEO,gg)){aLO.wxVkey=1
}
aLO.wxXCkey=1
}
var lKO=_v()
_(cIO,lKO)
if(_oz(z,117,cFO,fEO,gg)){lKO.wxVkey=1
}
oJO.wxXCkey=1
lKO.wxXCkey=1
_(hGO,cIO)
return hGO
}
xCO.wxXCkey=2
_2z(z,106,oDO,e,s,gg,xCO,'selectedItem','idx','')
}
else if(_oz(z,118,e,s,gg)){oBO.wxVkey=3
}
oBO.wxXCkey=1
_(aTN,bAO)
}
else{aTN.wxVkey=2
var tMO=_n('view')
_rz(z,tMO,'class',119,e,s,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,120,e,s,gg)){eNO.wxVkey=1
}
var bOO=_v()
_(tMO,bOO)
if(_oz(z,121,e,s,gg)){bOO.wxVkey=1
var oPO=_v()
_(bOO,oPO)
if(_oz(z,122,e,s,gg)){oPO.wxVkey=1
var xQO=_mz(z,'view',['catchtap',123,'class',1],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,125,e,s,gg)){oRO.wxVkey=1
var fSO=_v()
_(oRO,fSO)
var cTO=function(oVO,hUO,cWO,gg){
var lYO=_v()
_(cWO,lYO)
if(_oz(z,129,oVO,hUO,gg)){lYO.wxVkey=1
var aZO=_n('view')
_rz(z,aZO,'class',130,oVO,hUO,gg)
var e2O=_v()
_(aZO,e2O)
var b3O=function(x5O,o4O,o6O,gg){
var c8O=_v()
_(o6O,c8O)
if(_oz(z,134,x5O,o4O,gg)){c8O.wxVkey=1
}
c8O.wxXCkey=1
return o6O
}
e2O.wxXCkey=2
_2z(z,132,b3O,oVO,hUO,gg,e2O,'detail','index','index')
var t1O=_v()
_(aZO,t1O)
if(_oz(z,135,oVO,hUO,gg)){t1O.wxVkey=1
}
t1O.wxXCkey=1
_(lYO,aZO)
}
lYO.wxXCkey=1
return cWO
}
fSO.wxXCkey=2
_2z(z,127,cTO,e,s,gg,fSO,'seatsPriceDetail','index','sectionName')
}
oRO.wxXCkey=1
_(oPO,xQO)
}
var h9O=_v()
_(bOO,h9O)
var o0O=function(oBP,cAP,lCP,gg){
var tEP=_mz(z,'view',['catchtap',139,'class',1,'data-column',2,'data-no',3,'data-region',4,'data-row',5,'data-section',6,'style',7],[],oBP,cAP,gg)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,147,oBP,cAP,gg)){eFP.wxVkey=1
var bGP=_v()
_(eFP,bGP)
if(_oz(z,148,oBP,cAP,gg)){bGP.wxVkey=1
}
bGP.wxXCkey=1
}
eFP.wxXCkey=1
_(lCP,tEP)
return lCP
}
h9O.wxXCkey=2
_2z(z,138,o0O,e,s,gg,h9O,'selectedItem','idx','')
oPO.wxXCkey=1
}
else if(_oz(z,149,e,s,gg)){bOO.wxVkey=2
var oHP=_v()
_(bOO,oHP)
if(_oz(z,150,e,s,gg)){oHP.wxVkey=1
var xIP=_mz(z,'view',['catchtap',151,'class',1],[],e,s,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,153,e,s,gg)){oJP.wxVkey=1
}
oJP.wxXCkey=1
_(oHP,xIP)
}
var fKP=_v()
_(bOO,fKP)
var cLP=function(oNP,hMP,cOP,gg){
var lQP=_mz(z,'view',['catchtap',157,'class',1,'data-column',2,'data-no',3,'data-region',4,'data-row',5,'data-section',6,'style',7],[],oNP,hMP,gg)
var aRP=_v()
_(lQP,aRP)
if(_oz(z,165,oNP,hMP,gg)){aRP.wxVkey=1
var tSP=_v()
_(aRP,tSP)
if(_oz(z,166,oNP,hMP,gg)){tSP.wxVkey=1
}
tSP.wxXCkey=1
}
aRP.wxXCkey=1
_(cOP,lQP)
return cOP
}
fKP.wxXCkey=2
_2z(z,156,cLP,e,s,gg,fKP,'selectedItem','idx','')
oHP.wxXCkey=1
}
eNO.wxXCkey=1
bOO.wxXCkey=1
_(aTN,tMO)
}
oPN.wxXCkey=1
cQN.wxXCkey=1
oRN.wxXCkey=1
lSN.wxXCkey=1
aTN.wxXCkey=1
_(oLN,hON)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,167,e,s,gg)){fMN.wxVkey=1
var eTP=_n('view')
_rz(z,eTP,'class',168,e,s,gg)
var bUP=_v()
_(eTP,bUP)
if(_oz(z,169,e,s,gg)){bUP.wxVkey=1
}
var oVP=_v()
_(eTP,oVP)
if(_oz(z,170,e,s,gg)){oVP.wxVkey=1
}
bUP.wxXCkey=1
oVP.wxXCkey=1
_(fMN,eTP)
}
var cNN=_v()
_(oLN,cNN)
if(_oz(z,171,e,s,gg)){cNN.wxVkey=1
var xWP=_n('view')
_rz(z,xWP,'class',172,e,s,gg)
var oXP=_v()
_(xWP,oXP)
if(_oz(z,173,e,s,gg)){oXP.wxVkey=1
}
else if(_oz(z,174,e,s,gg)){oXP.wxVkey=2
}
else{oXP.wxVkey=3
var fYP=_mz(z,'button',['bindgetphonenumber',175,'bindtap',1,'class',2,'formType',3,'openType',4],[],e,s,gg)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,180,e,s,gg)){cZP.wxVkey=1
}
cZP.wxXCkey=1
_(oXP,fYP)
}
oXP.wxXCkey=1
_(cNN,xWP)
}
else{cNN.wxVkey=2
var h1P=_n('view')
_rz(z,h1P,'class',181,e,s,gg)
var o2P=_v()
_(h1P,o2P)
if(_oz(z,182,e,s,gg)){o2P.wxVkey=1
}
else if(_oz(z,183,e,s,gg)){o2P.wxVkey=2
var c3P=_mz(z,'button',['bindgetphonenumber',184,'bindtap',1,'class',2,'data-cinemaid',3,'data-seats',4,'data-seqNo',5,'formType',6,'openType',7],[],e,s,gg)
var o4P=_v()
_(c3P,o4P)
if(_oz(z,192,e,s,gg)){o4P.wxVkey=1
}
o4P.wxXCkey=1
_(o2P,c3P)
}
else{o2P.wxVkey=3
}
o2P.wxXCkey=1
_(cNN,h1P)
}
fMN.wxXCkey=1
cNN.wxXCkey=1
_(oBN,oLN)
cCN.wxXCkey=1
oDN.wxXCkey=1
_(bYL,oBN)
oZL.wxXCkey=1
_(cSL,bYL)
}
var oTL=_v()
_(r,oTL)
if(_oz(z,193,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(r,lUL)
if(_oz(z,194,e,s,gg)){lUL.wxVkey=1
}
var aVL=_v()
_(r,aVL)
if(_oz(z,195,e,s,gg)){aVL.wxVkey=1
}
var l5P=_n('order-modal')
_rz(z,l5P,'modalId',196,e,s,gg)
_(r,l5P)
var a6P=_n('toast')
_(r,a6P)
var t7P=_mz(z,'dynamicModal',['bindclose',197,'notify',1],[],e,s,gg)
_(r,t7P)
var e8P=_v()
_(r,e8P)
var b9P=_oz(z,200,e,s,gg)
var o0P=_gd(x[0],b9P,e_,d_)
if(o0P){
var xAQ=_1z(z,199,e,s,gg) || {}
var cur_globalf=gg.f
e8P.wxXCkey=3
o0P(xAQ,xAQ,e8P,gg)
gg.f=cur_globalf
}
else _w(b9P,x[0],1,26798)
var oBQ=_v()
_(r,oBQ)
var fCQ=_oz(z,202,e,s,gg)
var cDQ=_gd(x[0],fCQ,e_,d_)
if(cDQ){
var hEQ=_1z(z,201,e,s,gg) || {}
var cur_globalf=gg.f
oBQ.wxXCkey=3
cDQ(hEQ,hEQ,oBQ,gg)
gg.f=cur_globalf
}
else _w(fCQ,x[0],1,26857)
var tWL=_v()
_(r,tWL)
if(_oz(z,203,e,s,gg)){tWL.wxVkey=1
var oFQ=_mz(z,'yoda-slider',['bind:sliderEvent',204,'id',1,'title',2],[],e,s,gg)
_(tWL,oFQ)
}
var eXL=_v()
_(r,eXL)
if(_oz(z,207,e,s,gg)){eXL.wxVkey=1
var cGQ=_v()
_(eXL,cGQ)
var oHQ=_oz(z,209,e,s,gg)
var lIQ=_gd(x[0],oHQ,e_,d_)
if(lIQ){
var aJQ=_1z(z,208,e,s,gg) || {}
var cur_globalf=gg.f
cGQ.wxXCkey=3
lIQ(aJQ,aJQ,cGQ,gg)
gg.f=cur_globalf
}
else _w(oHQ,x[0],1,27047)
}
_ic(x[6],e_,x[0],e,s,r,gg);
oRL.wxXCkey=1
cSL.wxXCkey=1
oTL.wxXCkey=1
lUL.wxXCkey=1
aVL.wxXCkey=1
tWL.wxXCkey=1
tWL.wxXCkey=3
eXL.wxXCkey=1
cPL.pop()
cPL.pop()
cPL.pop()
cPL.pop()
cPL.pop()
hQL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[x[6]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/seat.wxml'] = [$gwx28_XC_15, './pages/cinemasub/seat.wxml'];else __wxAppCode__['pages/cinemasub/seat.wxml'] = $gwx28_XC_15( './pages/cinemasub/seat.wxml' );
	;__wxRoute = "pages/cinemasub/seat";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/seat.js";define("pages/cinemasub/seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(s,i){try{var o=t[s](i),n=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(n).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(n)}("next")}))}}function t(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}function a(){for(var e,t,a=z.regions,r=0;r<a.length;r++){var s=a[r];a[r].regionHeight=33*s.rowSize,a[r].regionWidth=31*s.columnSize}e=a[V].rowSize,t=a[V].columnSize,z.regions=a;var i,o=31*t,n=2*((i=t%2==0?t/2*31-4:(t+1)/2*31-4)-o/2+25);return{seatHeight:33*e,seatWidth:o=n+o,middleLinePosition:i,seatPaddingRight:n}}function r(){var e=0,t=0,a=0,r=0;if(z.recommendation&&z.recommendation.bestArea){var s=z.recommendation.bestArea,i=s.leftBottom,o=s.leftTop;s.rightBottom,e=31*(s.rightTop.colNum-o.colNum+1),t=33*(i.rowNum-o.rowNum+1),r=31*(o.colNum-1)-4,a=33*(o.rowNum-1)-3}return{bestAreaWidth:e,bestAreaHeight:t,bestAreaMarginTop:a,bestAreaMarginLeft:r}}function s(e){var t,r=a(),s=r.seatHeight,i=r.seatWidth,o=0,n=(K-i*e.scaleTo)/2;return t=(s+100)*(1-e.scaleTo)*ne/100,o=i*(1-e.scaleTo)*ce/100-25,n>0&&(o=-n-25),{seatTop:t,seatLeft:o}}function i(e){for(var t=e.row,a=e.column,r=z.regions[V],s=0,i=0,o=0;o<r.rows.length;o++){var n=r.rows[o];if(n.rowNum===t){s+=1;for(var c=0;c<n.seats.length;c++){if(n.seats[c].columnId===a){i+=1;break}i+=1}break}s+=1}return{top:33*s,left:31*i}}function o(e,t){var a=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[],s=e.data,i=s.seatWidth,o=s.seatHeight,n=s.content,c=(K-i*t.scaleTo)/2;0===r.length&&(r=[n.width/2,n.height/2]);var l=void 0,u=void 0,d=t.scaleTo===t.scaleMin,h=d?t.scaleMax:t.scaleMin;ne=r[0]/(i*h)*100,ce=r[1]/(o*h)*100,ne=(ne=ne>99?100:ne)<0?0:ne,ce=(ce=ce>99?100:ce)<0?0:ce,d?(u=-25,l=0):(u=(i-n.width)*(ne/100)-25,l=(l=(o+100-n.scrollHeight)*(ce/100))<0?0:l,u=u<0?-25:u),c>0&&(u=-c-25),t.scaleFrom=t.scaleTo,t.seatTop=l,t.seatLeft=u,e.setData({gpuSpeed:!1},(function(){e.setData({scaleFrom:t.scaleTo,scaleInfo:t,allowScroll:a,originX:ne,originY:ce})}))}function n(e,t){return t.reduce((function(t,a){return void 0!==e[a]&&(t[a]=e[a]),t}),{})}function c(e,t){return(e=e.replace(/</g,"&lt;").replace(/>/g,"&gt;")).replace(/(\{(.+?)\})/g,"<span style='color: "+t+"'>$1</span>").replace(/{|}/g," ")}function l(e){var t=void 0,a=z;return function(){return t&&a===z?t:(a=z,t=e())}}function u(){var e;return(e=[]).concat.apply(e,t(function(){var e;return(e=[]).concat.apply(e,t(z.regions.map((function(e){return e.rows}))))}().map((function(e){return e.seats.forEach((function(t){t.rowNum=e.rowNum})),e.seats}))))}function d(){var e={};return z.regions.forEach((function(t){var a=n(t,["columnSize","rowSize","regionId","regionName"]);t.rows.forEach((function(e){var t=n(e,["rowId","rowNum"]);e.seats.forEach((function(e){e.columnId&&(t[e.columnId]=e)})),a[e.rowId]=t})),e[t.regionId]=a})),e}function h(){return(ue()||[]).reduce((function(e,t){return t.seatNo&&(e[t.seatNo]=t),e}),{})}function f(){ue=l(u),de=l(d),he=l(h)}function g(e){var t=e&&e.length;if(t)return e[Math.floor(Math.random()*t)]}function m(e){var t=z,a=t.section,r=t.sections,s=a[e.sectionId],i=z.image,o=i.soldImages,n=i.forbidImages,c=i.forbidCoupleImages,l=i.coupleSoldImages,u=r.length;if(1===e.seatStatus){if("N"===e.seatType)return u>1?s.sectionNormalImage:"";if("L"===e.seatType||"R"===e.seatType)return u>1?s.sectionLoverImage:""}else if(-1!==re.LK.indexOf(e.seatStatus)){if(4===e.seatStatus){if("L"===e.seatType){var d=g(c);return me=d,d}if("R"===e.seatType){var h=me;return me="",h}return g(n)}if("L"===e.seatType){var f=g(l);return pe=f,f}if("R"===e.seatType){var m=pe;return pe="",m}return g(o)}return""}function p(e){for(var t=[],a=0;a<e.regions.length;a++)for(var r=e.regions[a].rows,s=0,i=r.length;s<i;s++)for(var o=r[s].seats,n=0;n<o.length;n++)if(o[n].selected&&t.length<=$){var c=e.regions[a],l=c.regionId,u=c.regionName;o[n].regionId=l,o[n].regionName=u,o[n].sectionName=e.section[o[n].sectionId].sectionName,t.push(o[n])}return t}function v(e,t){var a={sideFlag:!0,middleFlag:!0};return a=w(e,t,"left",a),w(e,t,"right",a)}function w(e,t,a,r){var s="left"==a?"right":"left";r=r||{sideFlag:!0,middleFlag:!0};var i=S(e,t,a);if(i&&i.seatStatus===re.N&&!i.selected){var o=S(i,t,a);if(o&&o.selected)return r.middleFlag&&(r.middleFlag=!1),r;if(!o||-1!==re.LK.indexOf(o.seatStatus)||o.seatStatus===re.E)for(var n=S(e,t,s);n&&-1===re.LK.indexOf(n.seatStatus)&&n.seatStatus!==re.E;){if(!n.selected)return r.sideFlag&&(r.sideFlag=!1),r;n=S(n,t,s)}}return r}function S(e,t,a){for(var r=null,s=[],i=0,o=t.length;i<o;i++)if(t[i].rowId===e.rowId){s=t[i].seats;break}for(var n=0;n<s.length;n++)if("left"===a){if(s[n].seatNo===e.seatNo&&s[n-1]){r=s[n-1];break}}else if(s[n].seatNo===e.seatNo&&s[n+1]){r=s[n+1];break}return r}function y(e){var t={},a=32;J&&J.length>0&&(a=41);var r=100-a-16,s=a;return e&&e.length>0&&(e.length>4?(r=41,s=43):(r=47,s=37)),t.content={displayHeight:r,height:r*Z/100,width:K,scrollHeight:55*Z/100},t.footer={displayHeight:s,height:s*Z/100,width:K},t}function b(e){return E({},y(e),{isShowRecommend:!(e.length>0)})}function I(e,t){var a=b(t);e.setData(a)}function T(){var e=y(),t=e.content.width,r=e.content.height,i=a(),o=i.seatWidth,n=i.seatHeight,c=(t-25)/o,l=r/n,u=Math.min(l,c),d=0,h=0;u=(u=u>1?1:u)<.3?.3:u,o<t&&n<r?(d=u,h=1):(d=u,h=u);var f=s({scaleTo:h});return{scaleFrom:d,scaleTo:h,scaleMin:u,scaleMax:1,seatTop:f.seatTop,seatLeft:f.seatLeft}}function D(e){var t=(e.containerInfo||y()).content,r=a().seatWidth;return{translateX:(r*=e.scaleTo)>t.width?(r-t.width)/2+25:0,translateY:0}}var x,_,P,k,L,N="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},R=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var a=[],r=!0,s=!1,i=void 0;try{for(var o,n=e[Symbol.iterator]();!(r=(o=n.next()).done)&&(a.push(o.value),!t||a.length!==t);r=!0);}catch(e){s=!0,i=e}finally{try{!r&&n.return&&n.return()}finally{if(s)throw i}}return a}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},E=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},M=(L=e(regeneratorRuntime.mark((function e(t){var a,r,s,i,o,n,c,l,u,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=void 0,r=void 0,!((s=t.length)<=0)){e.next=7;break}return e.abrupt("return",Promise.resolve({totalPrice:"",desc:"",content:z.defaultTitle||"",seatsPriceDetails:[],seatsPriceDetailsDisplay:!1,couponInfo:""}));case 7:if(i=t[0],o=i.sectionId,n=i.regionId,0===t.filter((function(e){return e.regionId!==n})).length){e.next=11;break}return X.showToast("请选择相同区域的座位"),e.abrupt("return",{error:"请选择相同区域的座位"});case 11:if(0===t.filter((function(e){return e.sectionId!==o})).length){e.next=30;break}return X.showToast({type:"loading",text:"获取价格中...",duration:!1}),c=G.page(),e.prev=14,e.next=17,G.deviceInfoByQQ().catch((function(){}));case 17:return l=e.sent,u=t.map((function(e){return E({},e,{fullReduceContent:z.price[e.sectionId].seatsPrice[s].content||null,fullReducePriority:z.price[e.sectionId].seatsPrice[s].fullReducePriority||null})})),d={seqNo:c.options.seqNo,channelId:G.channelId,seats:JSON.stringify({count:t.length,list:u}),deviceInfoByQQ:l},e.abrupt("return",G.request().post("/seat/v8/show/prices.json").header({token:G.$user.token}).send(d).host("api").ta().end().then((function(e){if(X.hideToast(),e.body.success){var t=e.body.data,a=t.seatsPrice,r=a.desc,s=a.totalPrice,i=a.content,o=void 0===i?"":i,n=t.seatsPriceDetails,c=t.seatsPriceDetailsDisplay,l=t.couponInfo;return z.price,c=0!==n.filter((function(e){return!!e.display})).length,{totalPrice:s,desc:r,content:o,seatsPriceDetails:n,seatsPriceDetailsDisplay:c,couponInfo:l}}throw new Error(e.body.error.message)})).catch((function(e){return X.hideToast(),X.showToast("网络异常，请重新选座"),c.reportError({message:"跨区选座获取价格失败 - "+e.message,error:e}),{error:e.message}})));case 23:return e.prev=23,e.t0=e.catch(14),X.hideToast(),c.reportError({message:"跨区选座获取价格失败 - 脚本错误 - "+e.t0.message,error:e.t0}),e.abrupt("return",{error:e.t0.messsage});case 28:e.next=33;break;case 30:r=z.price[t[0].sectionId],(a=r.seatsPrice[s]).couponInfo=r.couponInfo;case 33:return a&&a.totalPrice&&(a.totalPrice=a.totalPrice.replace(/元|￥/,""),a.seatsPriceDetails=r.seatsPriceDetail[s]||{},a.seatsPriceDetails.detail&&a.seatsPriceDetails.detail.forEach((function(e){e.desc=e.desc.map((function(e){return e.replace(/(-)(\d+)/,"$1¥$2")}))})),a.seatsPriceDetails.display&&(a.seatsPriceDetails.sectionName=z.section[t[0].sectionId].sectionName),a.seatsPriceDetailsDisplay=a.seatsPriceDetails.display,a.seatsPriceDetails=[a.seatsPriceDetails]),e.abrupt("return",Promise.resolve(a||{totalPrice:"",desc:"",content:"",seatsPriceDetails:[],seatsPriceDetailsDisplay:!1,couponInfo:""}));case 35:case"end":return e.stop()}}),e,this,[[14,23]])}))),function(e){return L.apply(this,arguments)}),G=getApp(),C=require("../../vendors/finger.js"),O=require("../../scripts/risk.js"),q=G.require("scripts/date2.js"),B=require("../../tpl/mobile-confirm"),A=(require("../../scripts/user"),require("../../tpl/access-limit")),F=require("./tpl/_rain"),H=require("./tpl/_cash-back-progress"),U=require("./tpl/_share-seat.js"),W=U.ShareSeat,j=U.SHARE_STATUS,X=require("../../components/toast/toast"),Q=require("../../constant/myt"),z={},J=[],$=4,Y=null,V=0,K=0,Z=0,ee=0,te=null,ae=0,re={E:0,N:1,LK:[2,3,4]},se=!1,ie=!1,oe=!1,ne=0,ce=0,le={},ue=void 0,de=void 0,he=void 0,fe=0,ge=0,me="",pe="",ve={needMobile:!0,data:{isPageContainerShow:!0,seatData:{},selectedData:[],scaleInfo:{scaleTo:1},checkedseats:JSON.stringify({count:0,list:[],sectionId:""}),rowNumberPosition:"absolute",scrollLeft:0,translateX:0,translateY:0,content:{displayHeight:75},footer:{displayHeight:9},seatImgMap:{"可选":"https://s0.pipi.cn/wxapp/images/seat-normal.png","不可选":"https://s0.pipi.cn/wxapp/images/seat-disabled.png","已选":"https://s0.pipi.cn/wxapp/images/seat-selected.png","情侣座":"https://s0.pipi.cn/wxapp/images/seat-lover.png"},x:0,y:0,showSide:!0,scrollTop:0,allowScroll:!0,originX:ne,originY:ce,needDuration:!1,hasShownAuth:!1,shareSeat:{},myNotify:null,selectRegionIndex:null,showRedBar:!1,redBarPosition:0,floorScrollLength:0,moreTopFloor:!1,morebottomFloor:!0,needMoveCircle:null,showSelected:!0,maxRegionNameLength:2,showActivity:!1,showDynamicEffect:!1,showDynamicSelectGif:!1,showGif:!1,showSeatGif:!1,gifLoaded:!1,seatGifLoaded:!1,gifSrc:"",seatGifSrc:"",seatGifStyle:"",gifStyle:null,gifDynamicList:[],gifSeatDynamicList:[],playCount:0,playSeatGifCount:0,isIphoneHighVision:G.isIphoneSpecial,isXiaomiBrand:!1,orderId:""},props:{val_cid:"c_hw1gt8n5"},seatGifTimer:null,selectSeat:function(e){var t=e.rowNum||e.row,a=e.seatNo||e.no,r=G.getUser().userId,s=z.regions.filter((function(t){return t.regionId===e.region||t.regionId===e.regionId}));if(0===s.length)return!1;for(var i=0,o=(s=s[0].rows).length;i<o;i++)if(t===s[i].rowNum){for(var n=s[i].seats,c=0;c<n.length;c++)if(a===n[c].seatNo){this.shareSeat.role&&(n[c].userId=r),this.selectSeatItem(n[c],void 0,void 0,!0);break}break}for(var l=0;l<z.regions.length;l++)z.regions[l].regionId===s.regionId&&(z.regions[l].rows=s);return z},selectSeatItem:function(e,t,a,r){var s=this.data,i=s.showDynamicEffect,o=s.showGif,n=s.selectedData,c=s.showDynamicSelectGif,l=s.showSeatGif,u=ue(),d=u.indexOf(e),h=this.data.userId,f=void 0,g=void 0;if(t=void 0===t?!e.selected:t,"L"===e.seatType?g=u[d+1]:"R"===e.seatType&&(g=u[d-1]),e.selected=t,e.selected?(f="N"===e.seatType||"L"===e.seatType||"R"===e.seatType?function(e){var t=z.image,a=t.selectSeatImages,r=t.selectedImages,s=t.coupleSelectedImages,i="";return"N"===e?(a.length?i=a[fe%a.length].selectImageUrl:r.length&&(i=r[fe%r.length]),fe++):(i=s[ge%s.length],ge++),i}(e.seatType):"",i&&r&&n.length<$&&!o&&this.calcGifPos(e.seatId||e.seatNo),"L"===e.seatType&&"R"===e.seatType||l&&(this.seatGifTimer&&null!==this.seatGifTimer&&clearTimeout(this.seatGifTimer),this.setData({showSeatGif:!1})),c&&r&&n.length<$&&"L"!==e.seatType&&"R"!==e.seatType&&(l&&(this.seatGifTimer&&null!==this.seatGifTimer&&clearTimeout(this.seatGifTimer),this.setData({showSeatGif:!1})),this.calcSeatGifPos(e.seatId||e.seatNo))):(f=m(e),c&&r&&n.length>0&&l&&(this.seatGifTimer&&null!==this.seatGifTimer&&clearTimeout(this.seatGifTimer),this.setData({showSeatGif:!1}))),this.shareSeat.role){var p=e.userId===h;a&&"guest"===this.shareSeat.role?e.showAvatar=t:p||1!==e.seatStatus?e.showAvatar=!1:e.showAvatar=t}e.bgImg=f,g&&(g.selected=t,g.bgImg=f,this.shareSeat.role&&(g.avatarUrl=e.avatarUrl,g.userId=e.userId,g.showAvatar=e.showAvatar,e.seatStatus=e.seatStatus,e.role=e.role))},findSelectedSeats:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=this,s=arguments.length>2&&void 0!==arguments[2]&&arguments[2],i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[];return e(regeneratorRuntime.mark((function e(){var o,n,l,u,d,h,f,g,m,v,w,S,y,b,T,D,x,_,P,k,L;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.length||s&&0!==i.length){e.next=2;break}return e.abrupt("return");case 2:return o=void 0,n=de(),s?(o=t,h=r.shareSeat,f=h.status,g=h.role,h.host,m=h.needGuestConfirm,i.forEach((function(e){var t=n[e.regionId][e.rowId][e.columnId];"guest"===g&&t.userId===r.data.userId&&m&&t.selected||(t.role="",t.avatarUrl="",t.userId="",r.selectSeatItem(t,!1))})),o.forEach((function(e){var t=n[e.sectionId][e.rowId][e.columnId];if("host"===g)t.role=e.role,t.avatarUrl=e.avatarUrl,t.userId=e.userId,r.selectSeatItem(t,!0);else if("guest"===g&&("guest"!==g||t.userId!==r.data.userId||!m||t.selected)){var a=f!==j.SHARE;t.seatStatus=a?3:t.seatStatus,t.role=e.role,t.avatarUrl=e.avatarUrl,t.userId=e.userId,r.selectSeatItem(t,!0,a)}}))):(l=n[a],o=t.split("|"),u=z.lastSelectedSeat.selectedSeatType,d=u&&u.split("|"),o.forEach((function(e,t){var a=e.split(":"),s=R(a,2),i=s[0],o=s[1],n=l[i][o];n.seatType=d[t]||"N",n.seatStatus=1,r.selectSeatItem(n,!0)}))),v=p(z),e.next=8,M(v);case 8:if(w=e.sent,S=w.totalPrice,y=w.desc,b=w.content,T=w.seatsPriceDetails,D=w.seatsPriceDetailsDisplay,x=w.couponInfo,!w.error||s){e.next=22;break}return _=n[a],P=z.lastSelectedSeat.selectedSeatType,k=P&&P.split("|"),o.forEach((function(e,t){var a=e.split(":"),s=R(a,2),i=s[0],o=s[1],n=_[i][o];n.seatType=k[t]||"N",n.seatStatus=1,r.selectSeatItem(n,!1)})),e.abrupt("return",!1);case 22:I(r,v),L=r.getSelectedSeats(v),r.setData({totalPrice:S,desc:y,activityContent:c(b,"#E04C3B"),seatsPriceDetails:T,seatsPriceDetailsDisplay:D,couponInfo:x,regions:z.regions,selectedData:v,checkedSeats:JSON.stringify(L)});case 25:case"end":return e.stop()}}),e,r)})))()},getSelectedSeats:function(e){var t={};t.count=e.length,t.list=[];for(var a=0;a<e.length;a++){var r;r=E({},he()[e[a].seatNo]),t.list.push(r)}return t},handleSelect:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var r,n,l,u,d,h,f,g,m,v,w,S,y,I,D,x,_,P,k,L,N,R,G,C;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!se&&!a.isMoving){e.next=2;break}return e.abrupt("return");case 2:if(!oe){e.next=4;break}return e.abrupt("return");case 4:if(oe=!0,r=t.currentTarget,n=r.dataset,l=n.checked,u=n.user,d=n.seatStatus,-1===re.LK.indexOf(d)&&d!==re.E){e.next=9;break}return e.abrupt("return");case 9:if(!a.shareSeat.role||!a.shareSeat.beforeChangeSeat({checked:l,seatUserId:u})){e.next=12;break}return oe=!1,e.abrupt("return");case 12:if(h=a,f={},g=a.selectSeat(r.dataset),m=p(g),!(m.length>$)){e.next=23;break}return g=a.selectSeat(r.dataset),m=p(g),X.showToast("一次最多购买"+($||4)+"张票"),oe=!1,e.abrupt("return",!1);case 23:return e.next=25,M(m);case 25:if(v=e.sent,w=v.totalPrice,S=v.desc,y=v.content,I=v.seatsPriceDetails,D=v.seatsPriceDetailsDisplay,x=v.couponInfo,!v.error){e.next=37;break}return a.selectSeat(r.dataset),oe=!1,e.abrupt("return");case 37:if(_=h.data.scaleInfo.scaleTo,P=T(),k=(P.scaleTo===P.scaleMax||P.scaleTo===_)&&P.scaleMin!==P.scaleMax,P.scaleTo=P.scaleMax,L=s(P),P.seatLeft=L.seatLeft,P.seatTop=L.seatTop,N=b(m),f=a.getSelectedSeats(m),!1,a.setData(E({},N,{totalPrice:w,desc:S,activityContent:c(y,"#E04C3B"),seatsPriceDetails:I,seatsPriceDetailsDisplay:D,couponInfo:x,forbidEnterScale:!1,regions:g.regions,selectedData:m,checkedSeats:JSON.stringify(f)})),k&&(R=i(r.dataset),G=R.top,C=R.left,setTimeout((function(){a.isMoving=!0,a.movingTimer=setTimeout((function(){a.isMoving=!1}),600),o(a,P,!0,[C*P.scaleMin,G*P.scaleMin])}),0)),a.shareSeat.role&&a.shareSeat.chooseSeat({selectedData:m,cancel:l}),I.length&&D)try{a.stats("view","b_kg2dvrxf")}catch(e){a.reportError(e)}a.rain.queueAnimation(m.length),oe=!1;case 53:case"end":return e.stop()}}),e,a)})))()},handleRecommend:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var r,i,o,n,l,u,d,h,f,g,m,v,w,S,y,b,T,D,x,k,L;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.shareSeat.role||!a.shareSeat.beforeChangeSeat({checked:!0,userId:a.shareSeat.userId})){e.next=2;break}return e.abrupt("return");case 2:for(r=t.currentTarget,i=JSON.parse(r.dataset.seats),o=r.dataset.remind,n=r.dataset.img||"https://s0.pipi.cn/wxapp/images/order/toast-seat-best.png",a.stats("click_b_Rt597",{index:r.dataset.count,custom:{seq_no_type:+(a.data.seatData.sections.length>1)}}),u=0;u<i.length;u++)(d=i[u]).regionId=d.sectionId,l=a.selectSeat(d);return h=p(l),e.next=11,M(h);case 11:if(f=e.sent,g=f.totalPrice,m=f.desc,v=f.content,w=f.seatsPriceDetails,S=f.seatsPriceDetailsDisplay,y=f.couponInfo,f.error)for(b=0;b<i.length;b++)(T=i[b]).regionId=T.sectionId,l=a.selectSeat(T);D=a.getSelectedSeats(h),I(a,h),(!a.rain.HASRAIN||a.rain.HASRAIN&&!a.rain.IMG_MAP.hasOwnProperty(h.length))&&X.showToast({type:"seat-select",text:o,imageUrl:n}),(x=a.data.scaleInfo).scaleTo=x.scaleMin,P=0,_=0,k={translateX:0,translateY:0},L=s(x),x.seatTop=L.seatTop,x.seatLeft=L.seatLeft,!1,a.setData(E({isShowRecommend:!1,regions:l.regions,selectedData:h,totalPrice:g,desc:m,activityContent:c(v,"#E04C3B"),seatsPriceDetails:w,seatsPriceDetailsDisplay:S,couponInfo:y,checkedSeats:JSON.stringify(D),scaleInfo:x,forbidEnterScale:!1,scaleFrom:x.scaleTo},k)),ie=!0,a.rain.queueAnimation(h.length,!0),a.shareSeat.role&&a.shareSeat.chooseSeat({selectedData:h,recommend:!0});case 36:case"end":return e.stop()}}),e,a)})))()},handleCancelSeat:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var r,s,i,o,n,l,u,d,h,f,g;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.currentTarget,s=a.selectSeat(r.dataset),i=p(s),o=a.getSelectedSeats(i),a.stats("click_b_Zpmwj",{seat_info:r.dataset.row+"/"+r.dataset.column+"/"+r.dataset.section,custom:{seq_no_type:+(a.data.seatData.sections.length>1)}}),I(a,i),e.next=8,M(i);case 8:if(n=e.sent,l=n.totalPrice,u=n.desc,d=n.content,h=n.seatsPriceDetails,f=n.seatsPriceDetailsDisplay,g=n.couponInfo,!n.error){e.next=19;break}return a.selectSeat(r.dataset),e.abrupt("return",!1);case 19:a.setData({regions:s.regions,selectedData:i,totalPrice:l,desc:u,activityContent:c(d,"#E04C3B"),seatsPriceDetails:h,seatsPriceDetailsDisplay:f,couponInfo:g,checkedSeats:JSON.stringify(o)}),a.shareSeat.role&&a.shareSeat.chooseSeat({selectedData:i,isDelete:!0}),a.rain.queueAnimation(i.length);case 22:case"end":return e.stop()}}),e,a)})))()},onGetPhoneNumber:function(e){var t=this;this.setMetric("getPhoneNumber",1,{type:"cinema-seat"}),G.bindPhoneNumber(e).then((function(a){var r=a.mobile,s=a.success,i=a.message;if(!s||!r)throw r&&G.setMobile(r),new Error(i);t.submitOrder(e)})).catch((function(a){G.$user.mobile?t.submitOrder(e):(t.mobileConfirm.show(),t.mobileConfirm.on("success",(function(a){G.setMobile(a),t.submitOrder(e)}))),t.reportError({message:"核心业务-座位图页绑定手机号错误",error:{stack:a.stack,message:a.message}})}))},submitOrderCheck:function(e){var t=this;if("host"===this.shareSeat.role){for(var a=!1,r=this.data.selectedData,s=0;s<r.length;s++)if("guest"===r[s].role){a=!0;break}if(a||this.shareSeat.status!==j.SHARE)this.submitOrder(e);else{try{this.stats("view","b_movie_r9sicqbc_mv")}catch(e){this.reportError(e)}this.orderModal.showModal("seat",{title:"提示",titleDesc:"您的好友还未选座，现在下单，好友将无法进行选座，确认下单？",buttonType:"CLOUMN",buttons:[{btnText:"取消",bindButtonTap:function(){try{t.stats("b_movie_rfz96wa0_mc")}catch(e){t.reportError(e)}}},{type:!0,btnText:"确认",bindButtonTap:function(){t.submitOrder(e);try{t.stats("b_movie_7njqgn7g_mc")}catch(e){t.reportError(e)}}}]})}}else this.submitOrder(e)},submitOrder:function(e){var t=this;if(this.stats("b_movie_xjfqjf3v_mc"),G.showBook.isActivity&&G.showBook.isLimit)this.orderModal.showModal("seat",{title:"本场每人限购1次,快去邀请好友一起购票吧~",singleLineTitle:!1,btnText:"知道了",bindButtonTap:function(){wx.navigateBack()}});else{var a=p(z);if("guest"!==this.shareSeat.role){var r=e.target,s=r.dataset.seats,i=r.dataset.seqno,o=r.dataset.cinemaid,n=void 0;try{n=function(){var e=G.store.get("__cps_package__"),t=G.store.get("__cps_write_time__"),a=Date.now();if(e&&t&&a-t<7776e6)return e}()}catch(e){this.reportError({message:"核心业务-座位图页创建订单getCpsPackage失败",error:{message:e.message,stack:e.stack}})}var c=this;if(s){var l,u=!0;if(a.forEach((function(e){var t=e.regionId;l?l!==t&&(X.showToast("请选择相同区域的座位"),u=!1):l=t})),u){var d=JSON.parse(s),h=d.list,f=h.length,g=[],m=z.regions.find((function(e){return e.regionId===l}));m?g=m.rows:this.reportError({messagge:"selectedRegion不存在",seatData:z,regionid:l,selectedData:a});for(var w=0;w<f;w++){var S=h[w];if("L"!==S.seatType&&"R"!==S.seatType){var y=v(S,g);if(!y.middleFlag)return X.showToast({type:"seat-error",text:"座位旁边不要留空",imageUrl:"https://s0.pipi.cn/wxapp/images/order/toast-seat-error.gif"}),"host"===this.shareSeat.role&&this.stats("view","b_movie_y1dd60ot_mv"),!1;if(!y.sideFlag)return X.showToast({type:"seat-error",text:"座位旁边不要留空",imageUrl:"https://s0.pipi.cn/wxapp/images/order/toast-seat-error.gif"}),"host"===this.shareSeat.role&&this.stats("view","b_movie_68w1szq0_mv"),!1}}if(ae>0&&f<ae)return X.showToast("本次改签的座位数不得小于"+ae),!1;var b=G.openPlatform.get(),I={url:"/createorder/v18/create.json",method:"POST",success:function(e){var r=e.body.data;if(X.hideToast(),r){wx.setStorageSync("orderInfo",r),wx.setStorageSync("seatOrderInfo",r),G._orderInfo=r,c.data.orderId=r.id;var s="/pages/cinemasub/seat?"+G.queryStringify(c.options),i={url:"../order/buy?orderId="+r.id+"&cinemaId="+o+"&backUrl="+encodeURIComponent(s)};if("host"===c.shareSeat.role){var n=c.shareSeat,l=n.uniqueId,u=n.seqNo,d=n.showId;i.url=i.url+"&fromShare=true&uniqueId="+l+"&seqNo="+u+"&showId="+d,c.shareSeat.notifySubmitOrder(r.id)}if(c.data.migrate&&"orderlist"==c.data.migrate.source&&(i.url+="&source="+c.data.migrate.source),r.others&&r.others.refundMigrateBubbleText){var h={bubbleText:r.others.refundMigrateBubbleText,bubbleId:r.others.refundMigrateBubbleId,bubbleTime:r.others.refundMigrateBubbleTime,bubbleFrequency:r.others.refundMigrateBubbleFrequency};i.url+="&bubbleRemind="+JSON.stringify(h)}r.notify?t.setData({myNotify:r.notify}):(G.goto(i.url),t.setData({orderId:r.id}));var f=c.data.seatData.sections,g=a[0].sectionId,m=!!a.filter((function(e){return e.sectionId!==g})).length,p=+(f.length>1);c.stats("order","b_wgbkrr1f",{order_id:r.id,custom:{show_id:c.options.seqNo,seq_no_type:p,seq_user_type:+m}},"c_movie_cinema_seat")}else c.reportError({message:"下单请求未返回orderInfo"})}};d.list=d.list.map((function(e){var t=E({},e,{type:e.seatType,sectionName:z.section[e.sectionId].sectionName});return delete t.seatType,t}));var T={channelId:G.channelId,clientType:"wechat_small_program",migrate:JSON.stringify(this.data.migrate),orderSource:"movie",seats:JSON.stringify(d),seqNo:i,originalPrice:this.data.totalPrice,version_name:G.version.split("wallet-v")[1],realNameMethod:1};if(b){var D=b.extChannelId,x=b.extUserId,_=b.extSubChannel;T.extChannelId=D,T.extUserId=x,T.extSubChannel=_,T.cityId=G.getPropSafely("city.id",G.$location,0)}["1184","1195","1216","1175","1176","1177","1184","1195","1208"].includes(String(G.scene))&&(n?n.scene=G.scene:n={scene:G.scene},b&&b.extChannelId&&(n.extChannelId=b.extChannelId));try{n&&(n={cps:n}),this.data.isXiaomiBrand&&(n=n?E({},n,{brand:1}):{brand:1}),n&&(T.cpsPackage=n)}catch(e){}X.showToast({type:"loading",text:"锁座中，正在为您计算最大优惠",duration:!1}),Y&&clearTimeout(Y),Y=setTimeout((function(){G.deviceInfoByQQ(e).then((function(e){T.deviceInfoByQQ=e,G.$uuidV2&&(I.url+=(~I.url.indexOf("?")?"&":"?")+"uuid="+encodeURIComponent(G.$uuidV2)),G.request().post(I.url).header({"x-need-ip":"1",token:G.$user.token}).send(T).host("api").ta().end().then((function(e){return I.success(e)})).catch((function(e){X.hideToast();var a=e&&e.res&&e.res.data&&e.res.data.error;if(a){if(401===a.code)return void G.logout();var r=19e6===a.code&&a.attach;if(r)return t.accessLimit.onConfirm=function(){return t.refreshSeat()},t.accessLimit.render(r),void t.accessLimit.show();var s=a?a.message:"抱歉，您的座位已被其他用户选中，请重新选择";return t.orderModal.showModal("seat",{title:"预订失败",titleDesc:s,btnText:"知道了",bindButtonTap:function(){105206===a.code&&X.showToast({type:"loading",text:"重新获取座位图",duration:!1}),c.refreshSeat().catch((function(){})).then((function(){wx.hideLoading()}))}}),void(-1===[105210,105103].indexOf(a.code)?t.reportError({message:"核心业务-创建订单失败-"+a.message,error:a}):-1===[10010104,10012008,10012009,10012010].indexOf(a.code)?X.showToast(a.message):X.showToast("抱歉座位预定失败，请您稍后再试"))}t.handleError(e)}))}))}),500)}}}else this.shareSeat.confirmSeat({selectedData:a})}},formSubmit:function(e){G.collectFormId(e.detail.formId)},scrollFloor:function(e){var t=this.data,a=t.moreTopFloor,r=t.morebottomFloor,s=t.regions,i=e.detail,o=i.scrollTop,n=i.scrollHeight;0===o?(a=!1,r=s.length>2):Math.abs(n-o-89)<10?(r=!1,a=!0):(a=!0,r=!0),this.setData({moreTopFloor:a,morebottomFloor:r})},clickFloor:function(e){var t=e.currentTarget.dataset.index,r=this.data.regions[t]||{},s=r.forbid,i=r.canSell,o=r.regionName;if(!0===s)return X.showToast("影院"+o+"区域暂未开放"),void this.stats("b_movie_uma1jf4a_mc",{click_type:"click_fail"});!1===i&&X.showToast("当前区域已满座，请选择其他分区"),this.stats("b_movie_uma1jf4a_mc",{click_type:"click_success"}),V=t;var n=T(),c=y(),l=c.content,u=c.footer,d=a(),h=d.seatHeight,f=d.seatWidth,g=d.middleLinePosition,m=d.seatPaddingRight,p=D({containerInfo:c,scaleTo:n.scaleTo});this.setData(E({selectRegionIndex:t,showRedBar:!1,footer:u,content:l,seatWidth:f,seatHeight:h,middleLinePosition:g,seatPaddingRight:m,scaleInfo:n,scaleFrom:n.scaleTo,forbidEnterScale:!0},p))},calculateFloorScroll:function(e){return this.data.floorScrollLength,e>1?36*(e-1):0},calculateRedBarPosition:function(e,t){return this.data.redBarPosition,e<1?0:e<2?14+36*e:e===t-1?74:50},showNotice:function(){try{this.stats("b_movie_zsbh7yje_mc",{click_type:2})}catch(e){this.reportError(e)}this.setData({showNoticeSwiper:!1})},foldNotice:function(){try{this.stats("b_movie_zsbh7yje_mc",{click_type:1})}catch(e){this.reportError(e)}this.setData({showNoticeSwiper:!0})},showTimeList:function(){var e=this.data,t=e.switchTimeScrollLength,a=e.switchTimeScrollLeft;if(t||a)t||(t=a);else{var r=z.relatedShow.findIndex((function(e){return e.seqNo===z.seqNo}));t=r>3?90*(r-2):0}this.setData({isShowTimeList:!0,scrollWithAnimate:!1,switchTimeScrollLength:t},(function(){this.setData({scrollWithAnimate:!0})})),this.stats("b_movie_am5p8bdt_mc",{click_type:2,status:this.availPercent});for(var s=0,i=z.relatedShow.length;s<i;s++)this.stats("view","b_movie_7oefnz92_mv")},foldTimeList:function(){this.setData({isShowTimeList:!1}),this.stats("b_movie_am5p8bdt_mc",{click_type:1,status:this.availPercent})},switchTime:function(e){try{this.stats("b_movie_7oefnz92_mc")}catch(e){this.reportError(e)}var t=wx.getSystemInfoSync(),a=e.currentTarget,r=this.data.switchTimeScrollLeft,s=0;this.options.seqNo=a.dataset.seqno,z.seqNo=a.dataset.seqno,e.detail.x&&e.detail.x!==t.windowWidth/2&&(s=r+(s=e.detail.x-t.windowWidth/2),this.setData({switchTimeScrollLength:s,scrollWithAnimate:!0,seatData:z})),clearTimeout(this.backTimer),clearTimeout(this.movingTimer),this.shareSeat.role&&this.shareSeat.unLoad(),V=0,this.setData({showRedBar:!1}),this.render(!0,!0)},switchTimeScroll:function(e){var t=e.detail.scrollLeft;this.setData({switchTimeScrollLeft:t})},showPriceDetail:function(){this.setData({showPriceDetail:!0,showActivity:!1}),this.stats("b_lfqnld5t")},hidePriceDetail:function(){this.setData({showPriceDetail:!1,showActivity:!1})},fetchSeatInfo:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,G.deviceInfoByQQ({},!1).catch((function(){}));case 2:return a=e.sent,e.abrupt("return",G.request().post("/seat/v8/show/seats.json").header({token:G.$user.token}).query({seqNo:t.options.seqNo,channelId:G.channelId,deviceInfoByQQ:a}).host("api").decrawler().then((function(e){return e})).catch((function(e){throw e})));case 4:case"end":return e.stop()}}),e,t)})))()},onLoad:(k=e(regeneratorRuntime.mark((function e(t){var a,r=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.options=t,e.prev=1,e.next=4,require.async("../order/scripts/order-modal.js");case 4:this.orderModal=e.sent,e.next=10;break;case 7:e.prev=7,e.t0=e.catch(1),this.reportError(e.t0);case 10:ve.val_cid="c_movie_cinema_seat",ve.val_val={cinemaid:"",movieId:"x",custom:{show_id:this.options.seqNo}},a=this,le={scrollTop:0,scrollLeft:0},this.rain=new F({page:this}),this.progress=new H({page:this}),this.mobileConfirm=new B({page:this}),this.accessLimit=new A({page:this}),this.shareSeat=new W({page:this}),this.shareSeat.on("seatRender",this.shareSeat.initAfterSeatShare.bind(this.shareSeat)),this.showGuideblacker=!1,O.params(),G.updateCode(),this.finger=new C({pinch:function(e){se=!0,_=_||e.scale;var t=P;if(e.scale>_)P=1;else{if(!(e.scale<_))return;P=0}var r=T();if(r.scaleTo=P?r.scaleMax:r.scaleMin,r.scaleTo!==a.data.scaleFrom&&r.scaleMax!==r.scaleMin&&t!==P){var i=s(r);r.seatTop=i.seatTop,r.seatLeft=i.seatLeft;var n=e.touches[0].clientX,c=e.touches[0].clientY,l=e.touches[1].clientX,u=e.touches[1].clientY,d=le,h=d.scrollLeft,f=d.scrollTop;o(a,r,!1,[(n+l)/2-25+(h=h||0),(c+u)/2-75+(f=f||0)])}},pressMove:function(){},touchStart:function(){a.setData({forbidEnterScale:!1})},touchEnd:function(){_=null,P=null,setTimeout((function(){se=!1}),500)}}),wx.getSystemInfo({success:function(e){te=e,K=e.windowWidth,Z=e.windowHeight,ee=e.pixelRatio,a.setData({ratio:ee,scaleFrom:"0.1"})}}),G.checkLogin({warn:"选座前请先登录",success:function(){var e=G.getUser().userId;r.setData({userId:e}),r.render();try{["1007","1008"].indexOf(G.scene)>-1&&!r.options.host?r.stats("view","b_movie_3ydby5wr_mv",{custom:{user_id:G.getUser().userId,source:0}}):r.stats("view","b_movie_3ydby5wr_mv",{custom:{user_id:G.getUser().userId,source:2}})}catch(e){}},fail:function(){return G.goto(-1)}}),t.sourceOrderId?(ae=t.seatCount,this.setData({migrate:{migrateTarget:!0,sourceOrderId:t.sourceOrderId,source:t.source}})):ae=0,this.options&&this.options.host&&G.set("hasShownLayer",!0);try{"1175"!==G.scene&&"1177"!==G.scene||this.setData({isWxVideo:!0})}catch(e){}this.getBrand();case 29:case"end":return e.stop()}}),e,this,[[1,7]])}))),function(e){return k.apply(this,arguments)}),onShow:function(){},onHide:function(){clearTimeout(this.backTimer)},onUnload:function(){X.hideToast(),ne=0,ce=0,V=0,this.setData({originX:ne,originY:ce}),clearTimeout(this.backTimer),clearTimeout(this.movingTimer),this.shareSeat.role&&this.shareSeat.unLoad(),this.orderModal.removeModal()},touchstart:function(e){this.finger.start(e)},touchmove:function(e){this.finger.move(e)},touchend:function(e){this.finger.end(e)},touchcancel:function(e){this.finger.cancel(e)},scroll:function(e){var t=this;le=e.detail,ie?(ie=!1,this.data.showSide||this.setData({showSide:!0})):(this.data.showSide&&this.setData({showSide:!1}),x&&clearTimeout(x),x=setTimeout((function(){t.setData({scrollTop:le.scrollTop,showSide:!0,gpuSpeed:!0})}),200))},onShareAppMessage:function(e){if("button"===e.from)return this.getSeatShareCard();if(0===Object.keys(z).length)return{};var t=z,a=t.showDate,r=t.showTime,s=t.movieName,i=(s?"《"+s+"》 ":"")+"座位图";if(a&&r){var o=a.split("-");i=(s?"《"+s+"》 ":"")+o[1]+"月"+o[2]+"日 "+r+"场次座位图"}else this.reportError({message:"核心业务-座位图缺少场次时间"});var n="/pages/cinemasub/seat?"+G.shareParams(this.options),c="pages/movie/index?redirect="+(n=encodeURIComponent(n));if(this.progress&&this.progress.data.showProgress){var l=this.progress.data,u=l.title,d=l.shareImg,h=l.jumpUrl;return{title:u,imageUrl:d.replace(/(w.h\/)/,""),path:"pages/movie/index?redirect="+encodeURIComponent(h)}}return{title:i,path:c}},render:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],s=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=this;X.showToast({type:"loading",text:"正在获取座位图",duration:!1}),this.fetchSeatInfo().then((function(o){var n=o.body.data;for(var l in n.user&&n.user.userPhone&&0!==n.user.mobileSourceType&&G.setMobile(n.user.userPhone),(z=function(){var e={};return Object.keys(n).forEach((function(t){"price"!==t&&"relatedShow"!==t&&"labelResource"!==t&&(n[t]&&"object"===N(n[t])?Object.keys(n[t]).forEach((function(a){return e[a]=n[t][a]})):e[t]=n[t])})),e}()).sections=[],z.section)z.section.hasOwnProperty(l)&&z.sections.push(z.section[l]);if(z.sections.length>1){var u=G.get("hasShownGuide"),d=!1;z.sections.sort((function(e,t){return e.sectionPrice!==t.sectionPrice&&(d=!0),e.index-t.index})),e.showGuideblacker=!(u||!d),e.stats("view","b_movie_nw0fefn4_mv")}if(z.price=n.price,z.relatedShow=n.relatedShow,z.labelResource=n.labelResource,z.notice&&z.notice.length){var h,g=wx.getSystemInfoSync();h=g.windowWidth<=320?22:g.windowWidth>=414?27:24,z.noticeMaxLength=h}J=[];var v=z.recommendation;if(v.isShowRecommendation){var w=v.bestRecommendation;for(var S in w)w.hasOwnProperty(S)&&w[S]&&0!==Object.keys(w[S]).length&&J.push(w[S])}for(var b=0;b<J.length;b++){for(var I=J[b].seats,x=0,_=I.length;x<_;x++)if(I[x].rowId&&I[x].columnId){for(var P,k=I[x],L=k.rowId,R=k.columnId,M=z.regions.filter((function(e){return e.regionId===I[x].sectionId}))[0].rows.filter((function(e){return e.rowId===L}))[0],C=0;C<M.seats.length&&(!M.seats[C].columnId||M.seats[C].columnId!==R);)C++;P=M.seats[C],I[x].seatNo=P.seatNo,I[x]=I[x]}J[b].seats=JSON.stringify(I),J[b].count=I.length}$=z.buyNumLimit?z.buyNumLimit:4;var O=Math.min($,5);J=(J=J.sort((function(e,t){return e.count>t.count?1:e.count===t.count?0:-1})).slice(0,O)).filter((function(e){return e.count>0}));var B=!0,A=0,F=0,H=0,U=-1,W=2;z.regions.forEach((function(e,t){var a=e.rows;e.forbid&&H++,-1===U&&e.canSell&&(U=t),e.regionName&&e.regionName.length>W&&(W=e.regionName.length),a.forEach((function(e){e.seats.forEach((function(e){1===e.seatStatus&&(B=!1,A++),0!==e.seatStatus&&F++;var t=m(e);e.bgImg=t}))}))})),z.regions.length>1&&H===z.regions.length&&wx.showModal({title:"当前场次暂未开放",content:"请稍后重试~",showCancel:!1,confirmText:"确定",confirmColor:"#F03D37",success:function(){wx.navigateBack()}});var j=0,Y=0;z.regions&&z.regions.length>1&&-1!==U&&(j=e.calculateFloorScroll(U),Y=e.calculateRedBarPosition(U,z.regions.length),e.stats("view","b_movie_euurf7y6_mv"),e.stats("b_movie_uma1jf4a_mc",{click_type:"slide"})),V=-1===U?0:U,s&&(ne=0,ce=0,ie=!1,le={scrollTop:0,scrollLeft:0});var K=T(),Z=y(),ee=Z.content,te=Z.footer,ae=a(),re=ae.seatHeight,se=ae.seatWidth,oe=ae.middleLinePosition,ue=ae.seatPaddingRight,de=D({containerInfo:Z,scaleTo:K.scaleTo}),he=r(),fe=he.bestAreaWidth,ge=he.bestAreaHeight,me=he.bestAreaMarginTop,pe=he.bestAreaMarginLeft;z.showDateText=new q(z.showDate).toString("M月d日"),z.watermark=z.watermark.replace("w.h/",""),e.availPercent=Math.round(A/F*100),B&&(t=!0),f(),z.tipTitle&&z.tipTitle.length>0&&(z.tipTitle=z.tipTitle.map((function(e){return c(e,"#F03D37")})));var ve=e.formatSeatDynamicData(z),we=ve.showDynamicEffect,Se=ve.gifList,ye=ve.showDynamicSelectGif,be=ve.gifSeatDynamicList;X.hideToast(),i.setData(E({originX:ne,originY:ce,cinemaId:n.cinema.cinemaId,footer:te,content:ee,regions:z.regions,seatData:z,activityContent:z.defaultTitle?c(z.defaultTitle,"#E04C3B"):"",recommendSeats:J,isShowRecommend:J.length>0,selectedData:p(z),middleLinePosition:oe,seatPaddingRight:ue,hallHeight:18*K.scaleTo,seatWidth:se,seatHeight:re,show:n.show,scaleFrom:K.scaleTo,scaleInfo:K,bestAreaWidth:fe,bestAreaHeight:ge,bestAreaMarginTop:me,bestAreaMarginLeft:pe,autoplay:!0,showNoticeSwiper:!0,isShowTimeList:t,isFullSeat:B,forbidEnterScale:s,showSelected:1!==U,selectRegionIndex:-1===U?0:U,morebottomFloor:z.regions.length>2,maxRegionNameLength:W,floorScrollLength:j,redBarPosition:Y,showDynamicEffect:we,gifDynamicList:Se,showDynamicSelectGif:ye,gifSeatDynamicList:be},de),(function(){var a=G.get("hasShownLayer"),r=e.data,s=r.regions,o=r.selectRegionIndex,c=r.toupperFloor,l=r.tolowerFloor,u=void 0!==l&&l,d=r.needMoveCircle,h=r.showRedBar;z.showLayer&&!a&&0===e.data.selectedData.length?(e.setData({showLayer:!0,showGuideblacker:e.showGuideblacker}),G.set("hasShownLayer",!0)):(e.setData({showGuideblacker:e.showGuideblacker}),e.hideLayer());var f=z.defaultReminder,g=!1;if(B)t=!0,z.beforeRemindTime="本场",z.afterRemindTime="，换个场次吧",z.remindTime="座位已满",g=!0;else if(f){var m=f.indexOf("{"),p=f.indexOf("}");z.beforeRemindTime=f.substr(0,m),z.afterRemindTime=f.substr(p+1),z.remindTime=f.substring(m+1,p),g=!0}if(0===o?c=!0:1===o?(d=!0,h=!1,setTimeout((function(){i.setData({needMoveCircle:!1,showRedBar:!0,showSelected:!0})}),1500)):h=!0,o===s.length-1&&(u=!0),V=o,e.setData({showRemind:g,seatData:z,selectRegionIndex:o,toupperFloor:c,tolowerFloor:u,needMoveCircle:d,showRedBar:h}),setTimeout((function(){g=!1,i.setData({showRemind:g})}),5e3),e.data.isShowRecommend&&e.stats("view","view_b_G9FGr",{custom:{seq_no_type:+(e.data.seatData.sections.length>1)}}),z.relatedShow.length>=2)try{e.stats("view","b_movie_68zfsl60_mv")}catch(t){e.reportError(t)}if(z.notice&&z.notice.length>0)try{e.stats("view","b_movie_b_rtn6clqn_mv")}catch(t){e.reportError(t)}var v=n.seat.image,w=v.doIconRain,S=v.iconRainTriggerMillis,y=v.iconRains,b=v.doIconRainType;e.rain.configRainAnimation(w,S,y,b),e.progress.fetchActivityInfo({seqNo:e.options.seqNo,channelId:G.channelId}).then((function(t){t||e.shareSeat.emit("seatRender",n.share.showButton)})).catch((function(t){e.shareSeat.emit("seatRender",n.share.showButton),e.reportError(t)}))})),e.shareSeat.data.shareButtonDesc=n.share&&n.share.buttonDesc;var Ie=z.lastSelectedSeat,Te=Ie.selectedSeats,De=Ie.selectedRegionId;e.findSelectedSeats(Te,De),wx.setNavigationBarTitle({title:z.cinemaName});var xe=G.getPropSafely("image.seatLegends",z,void 0),_e=G.getPropSafely("image.adReport",z,void 0),Pe=G.getPropSafely("watermark",z,void 0),ke=G.getPropSafely("adReport",z,void 0);xe&&_e&&(Q.props.val_cid=_e.cid,Q.props.stats(_e.viewBid,_e.valLab)),Pe&&ke&&(Q.props.val_cid=ke.cid,Q.props.stats(ke.viewBid,ke.valLab))})).catch((function(t){if(t.res&&t.res.data&&t.res.data.error){X.hideToast();var a=A.getAttachFromError(t);return a?(e.accessLimit.onConfirm=e.render.bind(e),e.accessLimit.render(a),void e.accessLimit.show()):(X.showToast({text:t.res.data.error.message,duration:!1}),void(i.backTimer=setTimeout((function(){X.hideToast(),wx.navigateBack()}),3e3)))}X.showToast("网络开小差，请稍后再试"),e.reportError({message:"核心业务-座位图渲染错误-"+t.message,error:{message:t.message,stack:t.stack}})}))},refreshSeat:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return this.fetchSeatInfo().then((function(r){var s=r.body.data.seat.regions;(z=E({},z,{regions:s})).regions.forEach((function(e){e.rows.forEach((function(e){e.seats.forEach((function(e){var t=m(e);e.bgImg=t}))}))})),e.formatSeatDynamicData(z);var i=p(z),o=T(),n=y(),c=n.content,l=n.footer,u=a(),d=u.seatHeight,h=u.seatWidth,g=u.middleLinePosition,v=u.seatPaddingRight,w=D({containerInfo:n,scaleTo:o.scaleTo});f(),e.setData(E({footer:l,content:c,seatWidth:h,seatHeight:d,middleLinePosition:g,seatPaddingRight:v,forbidEnterScale:t,seatData:z,regions:s,selectedData:[],checkedSeats:JSON.stringify({count:0,list:[]}),scaleFrom:o.scaleTo,scaleInfo:o},w));var S=z.lastSelectedSeat,b=S.selectedSeats,x=S.selectedRegionId;e.findSelectedSeats(b,x),I(e,i),X.hideToast()})).catch((function(t){X.hideToast(),e.handleError(t)}))},setOrigin:function(){var e=this,t=E({},this.data.scaleInfo),r=this.data.scaleInfo,s=a().seatWidth,i=(K-s*r.scaleTo)/2;r.seatTop=0,r.seatLeft=r.seatLeft<0?-25:0,i>0&&(r.seatLeft=-i-25),ne=ce=0,this.setData({allowScroll:!0}),le={scrollTop:t.seatTop,scrollLeft:t.seatLeft},setTimeout((function(){e.setData({scaleInfo:r,originX:ne,originY:ce,translateX:t.seatLeft,translateY:t.seatTop,scrollTop:t.seatTop,gpuSpeed:!0},(function(){e.isMoving=!1}))}),50),ie=!0},hideGuide:function(){this.setData({showGuide:!1,showGuideblacker:!1})},showActivityModal:function(){this.setData({showActivity:!0,showPriceDetail:!1})},hideLayer:function(){this.setData({showLayer:!1,showGuide:this.showGuideblacker}),this.showGuideblacker&&G.set("hasShownGuide",!0)},showCrawlerVerify:function(e,t){var a=this;X.hideToast(),t?(this.tencentSlider=this.selectComponent("#captcha"),this.tencentSlider&&this.tencentSlider.show()):this.setData({showSlideVerify:!0},(function(){a.Slider=a.selectComponent("#slider"),a.Slider.showSlider({requestCode:e,showCloseBtn:!1})}))},closeDynamicModal:function(){this.setData({myNotify:null})},formatSeatDynamicData:function(e){var t=!1,a=[],r=!1,s=[];if(e.image&&3===e.image.doIconRainType&&e.image.iconFireWorks&&e.image.iconFireWorks.length&&(t=!0,a=e.image.iconFireWorks,e.regions&&e.regions.length))try{e.regions.forEach((function(e){e.rows&&e.rows.forEach((function(e){e.seats&&e.seats.forEach((function(e){!e.seatNo||-1===e.seatNo.indexOf("#")&&-1===e.seatNo.indexOf(",")?e.seatId=e.seatNo:e.seatId=e.seatNo.replaceAll(/#|,/g,"-")}))}))}))}catch(e){this.reportError(e)}if(e.image&&e.image.selectSeatImages&&e.image.selectSeatImages.length>0&&((s=e.image.selectSeatImages.reduce((function(e,t){return t&&t.gifImageUrl&&e.push({url:t.gifImageUrl}),e}),[])).length>0&&(r=!0),e.regions&&e.regions.length))try{e.regions.forEach((function(e){e.rows&&e.rows.forEach((function(e){e.seats&&e.seats.forEach((function(e){!e.seatNo||-1===e.seatNo.indexOf("#")&&-1===e.seatNo.indexOf(",")?e.seatId=e.seatNo:e.seatId=e.seatNo.replaceAll(/#|,/g,"-")}))}))}))}catch(e){this.reportError(e)}return{gifList:a,showDynamicEffect:t,showDynamicSelectGif:r,gifSeatDynamicList:s}},calcGifPos:function(e){var t=this,a=wx.createSelectorQuery().in(this),r="#id-"+e;a.select(r).boundingClientRect(),a.exec((function(e){var a=e[0];if(a&&te){var r=a.top,s=a.left,i=a.right,o=te.windowWidth,n=Math.round(310*o/375),c=r-4-Math.round(196*n/310),l=(s+i)/2-n/2;c<0&&(c=0),l<0&&(l=0),l+n>o&&(l=o-n);var u="left: "+l+"px; top: "+c+"px";t.showDynamicGif(u)}}))},showDynamicGif:function(e){var t=this.data,a=t.gifDynamicList,r=t.playCount,s=a[r%a.length],i=s.url,o=s.duration,n=i+"?ts="+Date.now();this.setData({showGif:!0,gifSrc:n,gifStyle:e,playCount:r+1,duration:o})},calcSeatGifPos:function(e){var t=this,a=wx.createSelectorQuery().in(this),r="#id-"+e;a.select(r).boundingClientRect(),a.exec((function(e){var a=e[0];if(a&&te){var r=a.top,s=a.left,i=(a.right,a.width),o=te.windowWidth,n=Math.round(65*o/375),c=r-4-Math.round(65*n/65),l=s+i/2-n/2;c<0&&(c=0),l<0&&(l=0),l+n>o&&(l=o-n);var u="left: "+l+"px; top: "+c+"px";t.showSeatDynamicGif(u)}}))},showSeatDynamicGif:function(e){var t=this.data,a=t.gifSeatDynamicList,r=t.playSeatGifCount,s=a[r%a.length].url+"?ts="+Date.now();this.setData({showSeatGif:!0,seatGifSrc:s,seatGifStyle:e,playSeatGifCount:r+1,gifDuration:6e3})},handleGifLoad:function(){var e=this,t=this.data.duration;this.setData({gifLoaded:!0}),setTimeout((function(){e.setData({showGif:!1,gifLoaded:!1})}),t)},loadFailed:function(){this.setData({showGif:!1})},handleSeatGifLoad:function(){var e=this,t=this.data,a=t.gifDuration,r=t.showSeatGif;this.setData({seatGifLoaded:!0}),this.seatGifTimer=setTimeout((function(){r&&e.setData({showSeatGif:!1,seatGifLoaded:!1})}),a)},loadSeatFailed:function(){this.setData({showSeatGif:!1})},getBrand:function(){try{if(wx.getDeviceInfo){var e,t=wx.getDeviceInfo().brand,a=void 0===t?"":t,r="Xiaomi"===a||"Redmi"===a;this.setData({isXiaomiBrand:r})}}catch(e){this.setData({isXiaomiBrand:!1}),this.reportError({message:"座位图页-获取手机品牌失败",error:e,options:this.options||""})}},cancelOrder:function(e){var t=this;return G.request().delete("/order/v5/order/"+e+".json?scene=6").header({token:G.$user.token}).host("api").ta().end().then((function(e){e.body.data&&-1!==e.body.data.id||t.reportError({res:e,message:"核心业务-取消订单失败"}),t.setData({orderId:""})})).catch((function(e){var a=e.stack,r=e.message;t.reportError({message:"核心业务-取消订单失败-"+r,error:{stack:a,message:r}})}))},getOrderInfo:function(e){return G.request().get("/queryorder/v1/detail.json").query({clientType:G.clientType,channelId:G.channelId,orderId:e}).header({token:G.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(e){return e.body.data})).then((function(e){return!(e&&e.order&&0===e.order.payStatus&&0===e.order.uniqueStatus)})).catch((function(e){return!1}))},onBeforeLeave:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var t,r,s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=a,r=a.data.orderId,s=wx.getStorageSync("seatOrderInfo"),r){e.next=6;break}return wx.navigateBack(),e.abrupt("return");case 6:if(!s||r!==s.id){e.next=12;break}if(!s.hasPay){e.next=10;break}return wx.navigateBack(),e.abrupt("return");case 10:e.next=18;break;case 12:return e.next=14,a.getOrderInfo(r);case 14:if(!e.sent){e.next=18;break}return wx.navigateBack(),e.abrupt("return");case 18:a.setData({isPageContainerShow:!1}),wx.showModal({content:"返回后，您当前选中的座位将不再保留",cancelText:"继续选座",confirmText:"返回",confirmColor:"#FF0000",success:function(e){e.confirm?(t.cancelOrder(r),wx.navigateBack()):e.cancel&&t.setData({isPageContainerShow:!0})}});case 20:case"end":return e.stop()}}),e,a)})))()}};G.MoviePage(ve)}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/seat.js'});require("pages/cinemasub/seat.js");$gwx28_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_16 || [];
function gz$gwx28_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDialog']])
Z([3,'hideDialog'])
Z([3,'doNothing'])
Z([3,'backdrop'])
Z([3,'nullFuncButBindStats'])
Z([3,'reviewShare'])
Z([[2,'!'],[[7],[3,'isWxVideoSence']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_16=true;
var x=['./pages/cinemasub/sub-package/components/likeShare/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_16_1()
var eLQ=_v()
_(r,eLQ)
if(_oz(z,0,e,s,gg)){eLQ.wxVkey=1
var bMQ=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oNQ=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,6,e,s,gg)){xOQ.wxVkey=1
}
xOQ.wxXCkey=1
_(bMQ,oNQ)
_(eLQ,bMQ)
}
var oPQ=_n('slot')
_(r,oPQ)
eLQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/likeShare/_index.wxml'] = [$gwx28_XC_16, './pages/cinemasub/sub-package/components/likeShare/_index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/likeShare/_index.wxml'] = $gwx28_XC_16( './pages/cinemasub/sub-package/components/likeShare/_index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/likeShare/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/likeShare/_index.js";define("pages/cinemasub/sub-package/components/likeShare/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../scripts/draw-img"),a=(e=t)&&e.__esModule?e:{default:e},i=require("./_rgbUtils"),o=getApp(),r=o.require("scripts/movie"),n=r.userMarkedMovieCount,s=r.markedCountType,d=o.require("scripts/wxacode-unlimit").getWxcode,l="shareImageCanvas";o.MovieComponent({properties:{movieData:{type:Object,value:{},observer:"movieDataChange"},fromPage:String,noCustomNavigation:{type:Boolean,value:!1},showWishAnimation:{type:Boolean,value:!1},wishStatusImg:{type:String,optionalTypes:[null],value:""},wishStatusContent:{type:String,optionalTypes:[null],value:""}},data:{isWxVideoSence:"1175"===o.scene||"1177"===o.scene},attached:function(){},methods:{movieDataChange:function(e){var t=this;return e&&e.img&&!this.colorPromise?(this.colorPromise=new Promise((function(a,r){var n=e.img;n=(n=o.img(n,44,60)).replace(/^(http:\/\/)/g,"https://");var s=(new Date).getTime(),d=setTimeout((function(){r({imgUrl:n,err:{errMsg:"get image colors timeout"},downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}),15e3);wx.getImageInfo({src:n,success:function(h){i.utils.colors(h.path,l,{success:function(e){clearTimeout(d),t.colorObj=e,a()},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})},width:44,height:60})},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}})})),this.colorPromise):this.colorPromise},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){o.saveImageToPhotosAlbum({filePath:e.data.shareImageUrl,reportParams:{shareType:4,movieId:e.movieData.id},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！"),e.stats("cinema"===e.data.fromPage?"b_movie_j4njihbw_mc":"b_movie_ug6t91ih_mc")},fail:function(e){wx.hideLoading()}})},fail:function(t){e.triggerEvent("showsetting"),wx.hideLoading()}})},drawWhiteBG:function(e){e.beginPath(),e.setGlobalAlpha(1),e.arc(56,56,12,1*Math.PI,1.5*Math.PI),e.arc(694,56,12,1.5*Math.PI,0),e.arc(706,236,6,1.5*Math.PI,.5*Math.PI,!0),e.arc(694,1310,12,0,.5*Math.PI),e.arc(56,1310,12,.5*Math.PI,1*Math.PI),e.arc(44,236,6,.5*Math.PI,1.5*Math.PI,!0),e.lineTo(44,56),e.setFillStyle("white"),e.closePath(),e.fill(),e.draw(!0)},drawOthers:function(){var e=this;return new Promise((function(t,a){var r=e.imgCreater.ctx,l=r.createLinearGradient(0,0,0,1588);l.addColorStop(0,i.utils.rgbToHex(e.colorObj.dominant)),l.addColorStop(1,"#2C2C2C"),r.setFillStyle(l),r.fillRect(0,0,750,1588),r.draw(!0),e.drawWhiteBG(r);var h=o.$user.avatarUrl||o.getPropSafely("wxUserInfo.userInfo.avatarUrl",o.$user),c=o.$user.nickName||o.getPropSafely("wxUserInfo.userInfo.nickName",o.$user),g=e.movieData.levelpathBlack,m=e.movieData.nm;c=c.length>18?c.substring(0,18)+"...":c,m=m.length>18?m.substring(0,18)+"...":m,r.setFontSize(30);var u=r.measureText("《"+m+"》").width,x=r.measureText(c).width;c.length>13&&(c=c.length>13?c.substring(0,13)+"...":c,x=r.measureText(c).width-20);var f=(750-u)/2-94-5;f>0&&(r.setLineWidth(2),r.setLineDash([10,10],0),r.setStrokeStyle("#EDEDED"),r.moveTo(94,236),r.lineTo(94+f,236),r.moveTo(656-f,236),r.lineTo(656,236),r.stroke(),r.draw(!0),r.setLineDash([0,0],0));var v=[{drawType:"image",x:80,y:414,zIndex:4,height:872,width:590,url:o.img(e.movieData.img,590,872)},{drawType:"image",x:136,y:136,zIndex:4,height:84,width:84,url:h,avatar:!0,radius:42},{drawType:"rect",x:194,y:1362,height:146,width:366,lineWidth:1,radius:8,borderColor:"rgba(255, 255, 255, 0.2)",backgroundColor:"rgba(255, 255, 255, 0.2)"},{drawType:"text",color:"#555555",zIndex:4,fontSize:28,textAlign:"left",text:c,x:198,y:96},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:375,y:217},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:374.5,y:216.5},{drawType:"image",x:294,y:332,zIndex:4,height:52,width:162,url:"https://p0.meituan.net/scarlett/f692b11d4973fdc7036e5a6596a97d655209.png"},{drawType:"text",color:"rgba(255, 255, 255, 0.7)",zIndex:4,fontSize:18,textAlign:"center",text:"美团、大众点评和微信的一站式影视信息由猫眼提供",x:375,y:1554},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"猫眼想看分享",x:352,y:1401},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"微信扫码查看更多",x:352,y:1447}];if(e&&e.__data__&&e.__data__.wishStatusImg&&e.__data__.wishStatusContent){var w="string"==typeof e.__data__.wishStatusContent?e.__data__.wishStatusContent.length:0;w&&e.drawWishStatus({x:644-20*w,y:44,width:62+20*w,height:44,topRightRadius:12,bottomLeftRadius:12},v)}if(g&&v.push({drawType:"image",x:200+x,y:92,height:34,width:70,url:g}),e.movieData.sc){var p="cinema"===e.data.fromPage?e.movieData.scDesc:e.movieData.snum+"人评";p=p||"尚无评论";var y=e.movieData.sc;y=Number(y).toFixed(1);var I="猫眼点映评分"===e.movieData.scoreLabel?"点映评分：":"猫眼评分：";v=v.concat([{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:210,y:275},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:362,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:394,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:209.5,y:274.5},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:361.5,y:274.5},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:393.5,y:274.5}])}else v.push({drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:""+(e.movieData.pubDesc||e.movieData.publish||""),x:375,y:276});e.imgCreater.setExtraData(v);var _=[d({pageurl:"cinema"===e.data.fromPage?"/pages/cinemasub/movie":"/pages/movie/movie",scene:{movieId:e.movieData.id,lstype:"qr"},width:130}),n(e.movieData.id,s.wantToSee).catch((function(t){return e.reportError(t)}))];Promise.all(_).then((function(i){var r=o.getPropSafely("data.markedCount",i[1],0),n=o.getPropSafely("data.content",i[1],"").replace(/{}/,""+r);e.imgCreater.setExtraData([{drawType:"image",x:202,y:1370,zIndex:4,height:130,width:130,url:i[0]},{drawType:"text",color:"#999999",zIndex:4,fontSize:24,textAlign:"left",text:n,x:198,y:140}]),e.imgCreater.draw().then((function(){t()})).catch(a)})).catch((function(e){a(e)}))}))},drawWishStatus:function(e,t){var a=e.x,i=void 0===a?564:a,o=e.y,r=void 0===o?44:o,n=e.width,s=void 0===n?142:n,d=e.height,l=void 0===d?44:d,h=e.radius,c=void 0===h?0:h,g=e.topRightRadius,m=void 0===g?12:g,u=e.bottomLeftRadius,x=void 0===u?12:u,f=e.bottomRightRadius,v=void 0===f?0:f,w=e.topLeftRadius,p=void 0===w?0:w,y=this.imgCreater.ctx;y.save();var I=y.createLinearGradient(i,r,i+s,r+l);I.addColorStop(0,"#6693D8"),I.addColorStop(1,"#8071C2"),y.setFillStyle(I),y.beginPath(),y.moveTo(i+c,r),c||m?y.lineTo(i+s-(c||m),r):y.lineTo(i+s,r),(c||m)&&y.arc(i+s-(c||m),r+(c||m),c||m,1.5*Math.PI,2*Math.PI,!1),c||v?y.lineTo(i+s,r+l-(c||v)):y.lineTo(i+s,r+l),(c||v)&&y.arc(i+s-(c||v),r+l-(c||v),c||v,0,.5*Math.PI,!1),c||x?y.lineTo(i+(c||x),r+l):y.lineTo(i,r+l),(c||x)&&y.arc(i+(c||x),r+l-(c||x),c||x,.5*Math.PI,Math.PI,!1),c||p?y.lineTo(i,r+(c||p)):y.lineTo(i,r),(c||p)&&y.arc(i+(c||p),r+(c||p),c||p,Math.PI,1.5*Math.PI,!1),y.closePath(),y.clip(),y.fillRect(i,r,s,l),y.draw(!0),y.restore(),t.push({drawType:"image",x:i+14,y:r+7,zIndex:4,height:32,width:32,url:this.__data__.wishStatusImg},{drawType:"text",x:i+50,y:r+11,color:"rgba(255,255,255,0.90)",fontweight:600,zIndex:4,fontSize:20,textAlign:"left",text:this.__data__.wishStatusContent})},showLoading:function(){this.createImageError?this.toast("生成图片出错，请稍后重试！"):this.data.shareImageUrl||wx.showLoading({mask:!0,title:"正在生成图片"})},hideDialog:function(e){var t=this;e?this.setData({hideAnimation:!1,showDialog:!1}):this.setData({hideAnimation:!0},(function(){setTimeout((function(){t.setData({showDialog:!1},(function(){t.setData({hideAnimation:!1})}))}),300)}))},showDialog:function(e){var t=this,i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(this.movieData=e,!this.data.shareImageUrl||this&&this.__data__&&this.__data__.wishStatusImg){var r=function(){if(!t.imgCreater){var e={useBgImage:!1,timeout:2e4,canvasId:l,fileType:"jpg",destHeight:1588,destWidth:750,imgArr:[]};t.imgCreater=new a.default(t,e)}setTimeout((function(){t.drawOthers().then((function(){return t.imgCreater.draw()})).then((function(e){t.setData({showDialog:!0,shareImageUrl:e},(function(){var a="cinema"===t.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";t.stats("view",a),t.triggerEvent("setimage",{url:e}),wx.hideLoading()}))})).catch((function(e){o.owl.error.pushError({sec_category:"like share load main image error",content:e,level:"error",category:"jsError",contextData:{}},!1),wx.hideLoading()}))}),200)};this.colorObj?r():this.movieDataChange(this.movieData)?this.movieDataChange(this.movieData).then((function(){r()})).catch((function(a){o.owl.error.pushError({sec_category:"like share load color image error",content:a,level:"error",category:"jsError",contextData:{}},!1),(a=a.err||a)&&a.errMsg&&a.errMsg.indexOf("fail canvas is empty")>=0&&i?t.showDialog(e,!1):t.createImageError=a})):this.createImageError={errMsg:"this.colorPromise is undefined"}}else{this.setData({showDialog:!0});var n="cinema"===this.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";this.stats("view",n)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/likeShare/_index.js'});require("pages/cinemasub/sub-package/components/likeShare/_index.js");$gwx28_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_17 || [];
function gz$gwx28_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([[7],[3,'showAssist']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_17=true;
var x=['./pages/cinemasub/sub-package/components/message-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_17_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,1,e,s,gg)){hSQ.wxVkey=1
}
hSQ.wxXCkey=1
}
cRQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/message-modal/index.wxml'] = [$gwx28_XC_17, './pages/cinemasub/sub-package/components/message-modal/index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/message-modal/index.wxml'] = $gwx28_XC_17( './pages/cinemasub/sub-package/components/message-modal/index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/message-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/message-modal/index.js";define("pages/cinemasub/sub-package/components/message-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({val_cid:"c_mini_cinema_schedule",properties:{cinemaId:{type:Number,value:0}},data:{showModal:!1,showAssist:!1,assistText:"辅助操作",mainText:"我知道了",title:"温馨提示",content:"观众须测量体温，并扫影院场所码或数字哨兵，查验72小时内核酸检测阴性证明后方可入场，不得以24小时内核酸采样证明入场，不得以现场抗原检测代替有效核酸阴性证明。未戴口罩和体温≥37.3°C以上者不得进入。",mainUrl:"",assistUrl:""},lifetimes:{attached:function(){var t=this;wx.getNetworkType({success:function(e){"none"!=e.networkType?t.fetchMessageData():(t.toast("网络异常，请检查网络"),t.onHide())},fail:function(){t.toast("网络异常，请检查网络"),t.onHide()}})}},methods:{fetchMessageData:function(){var e=this,a=this.properties.cinemaId;return t.request().get("/avitrade/gateway/tag/popus/cinemapoint.json").host("api").query({channelId:t.channelId,ci:t.$location.city?t.$location.city.id:1,cinemaId:a,uuid:t.$uuid||null}).header({"content-type":"application/json","x-ta":1}).token().ta().end().then((function(t){var a=t.body.data;if(t.body.success&&a)if(a.content){var s=a.title,i=a.content,n=a.buttonList;if(n&&1===n.length)e.setData({title:s,content:i,mainText:n&&n[0].content,mainUrl:n&&n[0].url,showAssist:!1,showModal:!0});else if(n&&Array.isArray(n)){var o=n.filter((function(t){return"2"===String(t&&t.type)})),c=n.filter((function(t){return"1"===String(t&&t.type)}));e.setData({title:s,content:i,mainText:c&&c[0].content,mainUrl:c&&c[0].url,assistText:o&&o[0].content,assistUrl:o&&o[0].url,showAssist:!0,showModal:!0})}else e.setData({showModal:!1})}else e.setData({showModal:!1})})).catch((function(t){e.reportError(t)}))},handleClose:function(){this.setData({showModal:!1})},handleAssist:function(){var e=this.data,a=e.assistText,s=e.assistUrl;try{this.stats("b_movie_ni4j80s9_mc",{custom:{click_type:"subsidiary",click_keyword:a}})}catch(e){}this.setData({showModal:!1}),s&&t.goto(s)},handleMain:function(){var e=this.data,a=e.mainText,s=e.mainUrl;try{this.stats("b_movie_ni4j80s9_mc",{custom:{click_type:"main",click_keyword:a}})}catch(e){}this.setData({showModal:!1}),s&&t.goto(s)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/message-modal/index.js'});require("pages/cinemasub/sub-package/components/message-modal/index.js");$gwx28_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_18 || [];
function gz$gwx28_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'notify']])
Z([3,'handleClose'])
Z([3,'dynamic-modal'])
Z([3,'doNothing'])
Z([3,'dynamic-modal-container'])
Z([[6],[[7],[3,'notify']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_18=true;
var x=['./pages/cinemasub/sub-package/components/order/dynamicModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_18_1()
var cUQ=_v()
_(r,cUQ)
if(_oz(z,0,e,s,gg)){cUQ.wxVkey=1
var oVQ=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lWQ=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var aXQ=_n('richTag')
_rz(z,aXQ,'content',5,e,s,gg)
_(lWQ,aXQ)
_(oVQ,lWQ)
_(cUQ,oVQ)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/order/dynamicModal/index.wxml'] = [$gwx28_XC_18, './pages/cinemasub/sub-package/components/order/dynamicModal/index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/order/dynamicModal/index.wxml'] = $gwx28_XC_18( './pages/cinemasub/sub-package/components/order/dynamicModal/index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/order/dynamicModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/order/dynamicModal/index.js";define("pages/cinemasub/sub-package/components/order/dynamicModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{notify:Object,mvBid:String,clickBid:String},methods:{doNothing:function(){},handleClose:function(){this.triggerEvent("close")},handleBtnClick:function(){this.data.notify.jumpUrl&&t.goto(this.data.notify.jumpUrl),this.triggerEvent("close"),this.data.clickBid&&this.stats(this.data.clickBid)}},observers:{notify:function(t){t&&this.data.mvBid&&this.stats("view",this.data.mvBid)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/order/dynamicModal/index.js'});require("pages/cinemasub/sub-package/components/order/dynamicModal/index.js");$gwx28_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_19 || [];
function gz$gwx28_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'?:'],[[7],[3,'maskClosable']],[1,'closeModal'],[1,'']])
Z([a,[3,'modal '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'P']],[1,'no-mask'],[1,'']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'type']],[1,'P']],[[2,'!'],[[7],[3,'isMirgate']]]])
Z([3,'wrap-box'])
Z([[2,'!'],[[7],[3,'isMirgate']]])
Z([3,'empty'])
Z([3,'wrap'])
Z([a,[3,'title '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,'S']],[[2,'==='],[[7],[3,'type']],[1,'M']]],[[2,'==='],[[7],[3,'type']],[1,'L']]],[[2,'==='],[[7],[3,'type']],[1,'R']]],[1,'popups'],[1,'normal']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'titleDesc']]],[[2,'!'],[[7],[3,'showCancel']]]],[[2,'?:'],[[7],[3,'singleLineTitle']],[1,'single-line'],[1,'mutil-line']],[1,'']]])
Z([[7],[3,'showCancel']])
Z([[7],[3,'title']])
Z([[7],[3,'titleDesc']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,'M']],[[2,'==='],[[7],[3,'type']],[1,'L']]],[[7],[3,'imageUrl']]])
Z([[2,'==='],[[7],[3,'type']],[1,'S']])
Z([[2,'==='],[[7],[3,'type']],[1,'R']])
Z([3,'bindButtonTap'])
Z([3,'detail'])
Z([[2,'>'],[[7],[3,'originPrice']],[[7],[3,'price']]])
Z([[2,'==='],[[7],[3,'type']],[1,'C']])
Z([[7],[3,'showAdLabel']])
Z([[7],[3,'buttons']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buttonType']],[1,'R']],[[6],[[7],[3,'buttons']],[3,'length']]],[[7],[3,'useButtons']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buttonType']],[1,'C']],[[2,'==='],[[6],[[7],[3,'buttons']],[3,'length']],[1,2]]],[[7],[3,'useButtons']]])
Z([[7],[3,'needCountdown']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'P']],[[2,'!'],[[7],[3,'isMirgate']]]])
Z([[7],[3,'animationData']])
Z(z[15])
Z([3,'wrap-dropdown'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'*'],[[7],[3,'customTabHeight']],[1,2]]],[1,'rpx']])
Z([3,'dropdown-main'])
Z([3,'dropdown-detail'])
Z([[7],[3,'priceDesc']])
Z(z[11])
Z([[7],[3,'contentText']])
Z([[7],[3,'btnText']])
Z([[7],[3,'isMirgate']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_19=true;
var x=['./pages/cinemasub/sub-package/components/order/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_19_1()
var eZQ=_v()
_(r,eZQ)
if(_oz(z,0,e,s,gg)){eZQ.wxVkey=1
var b1Q=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,3,e,s,gg)){o2Q.wxVkey=1
var f5Q=_n('view')
_rz(z,f5Q,'class',4,e,s,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,5,e,s,gg)){c6Q.wxVkey=1
var o8Q=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',8,e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,9,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,10,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(o0Q,tCR)
if(_oz(z,11,e,s,gg)){tCR.wxVkey=1
}
var eDR=_v()
_(o0Q,eDR)
if(_oz(z,12,e,s,gg)){eDR.wxVkey=1
}
else if(_oz(z,13,e,s,gg)){eDR.wxVkey=2
}
else if(_oz(z,14,e,s,gg)){eDR.wxVkey=3
var oFR=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,17,e,s,gg)){xGR.wxVkey=1
}
xGR.wxXCkey=1
_(eDR,oFR)
}
else if(_oz(z,18,e,s,gg)){eDR.wxVkey=4
var oHR=_n('slot')
_(eDR,oHR)
}
var bER=_v()
_(o0Q,bER)
if(_oz(z,19,e,s,gg)){bER.wxVkey=1
}
lAR.wxXCkey=1
aBR.wxXCkey=1
tCR.wxXCkey=1
eDR.wxXCkey=1
bER.wxXCkey=1
_(o8Q,o0Q)
var fIR=_v()
_(o8Q,fIR)
var cJR=function(oLR,hKR,cMR,gg){
var lOR=_v()
_(cMR,lOR)
if(_oz(z,22,oLR,hKR,gg)){lOR.wxVkey=1
}
lOR.wxXCkey=1
return cMR
}
fIR.wxXCkey=2
_2z(z,20,cJR,e,s,gg,fIR,'item','index','index')
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,23,e,s,gg)){c9Q.wxVkey=1
}
c9Q.wxXCkey=1
_(c6Q,o8Q)
}
var h7Q=_v()
_(f5Q,h7Q)
if(_oz(z,24,e,s,gg)){h7Q.wxVkey=1
}
c6Q.wxXCkey=1
h7Q.wxXCkey=1
_(o2Q,f5Q)
}
var x3Q=_v()
_(b1Q,x3Q)
if(_oz(z,25,e,s,gg)){x3Q.wxVkey=1
var aPR=_mz(z,'view',['animation',26,'bindtap',1,'class',2,'style',3],[],e,s,gg)
var tQR=_n('view')
_rz(z,tQR,'class',30,e,s,gg)
var bSR=_n('view')
_rz(z,bSR,'class',31,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,32,e,s,gg)){oTR.wxVkey=1
}
var xUR=_v()
_(bSR,xUR)
if(_oz(z,33,e,s,gg)){xUR.wxVkey=1
}
var oVR=_v()
_(bSR,oVR)
if(_oz(z,34,e,s,gg)){oVR.wxVkey=1
}
oTR.wxXCkey=1
xUR.wxXCkey=1
oVR.wxXCkey=1
_(tQR,bSR)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,35,e,s,gg)){eRR.wxVkey=1
}
eRR.wxXCkey=1
_(aPR,tQR)
_(x3Q,aPR)
}
var o4Q=_v()
_(b1Q,o4Q)
if(_oz(z,36,e,s,gg)){o4Q.wxVkey=1
}
o2Q.wxXCkey=1
x3Q.wxXCkey=1
o4Q.wxXCkey=1
_(eZQ,b1Q)
}
eZQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/order/modal/index.wxml'] = [$gwx28_XC_19, './pages/cinemasub/sub-package/components/order/modal/index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/order/modal/index.wxml'] = $gwx28_XC_19( './pages/cinemasub/sub-package/components/order/modal/index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/order/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/order/modal/index.js";define("pages/cinemasub/sub-package/components/order/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},t=getApp(),i={NO_PICTURE_TYPE:"N",SMALL_PICTURE_TYPE:"S",BIG_PICTURE_TYPE:"M",WHOLE_PICTURE_TYPE:"L",NEW_PICTURE_TYPE:"R",MIGRATE_DESCRIPTION:"D",NO_PICTURE_DROPDOWN_TYPE:"P",CUSTOMIZED_TYPE:"C",OTHER_TYPE:"O"},a={ROW:"R",CLOUMN:"C"},s={show:!1,type:i.OTHER_TYPE,title:"",maskClosable:!1,useButtons:!0,singleLineTitle:!0,titleDesc:"",btnText:"",bindButtonTap:"",openType:"",dataShareType:"",imageUrl:"",contentText:"",price:"",originPrice:"",list:[],showCancel:!1,buttonType:a.ROW,needCountdown:!1,time:-1,customTabHeight:64,priceDesc:"",cinemaName:"",buttons:[]};Component({data:{show:!1,expireTime:""},properties:{modalId:{type:String,value:""}},methods:{closeModal:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.expireTimeTimer&&clearInterval(this.expireTimeTimer),this.properties.modalId&&this.properties.modalId!=e||(this.setData({show:!1}),this.setData(s))},empty:function(){},showModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=this,n=arguments[1],r=arguments[2];if(this.setData(s),this.closeModal=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";o.expireTimeTimer&&clearInterval(o.expireTimeTimer),o.properties.modalId&&o.properties.modalId!=e||(o.setData({show:!1}),o.setData(s))},this.properties.modalId&&(this.closeModal=this.closeModal.bind(this,this.properties.modalId)),!this.properties.modalId||this.properties.modalId==t){var T=n.type,l=n.bindButtonTap,h=n.buttons,c=n.btnText,p=n.buttonType,d=n.closeModal,m=n.needCountdown,u=n.time,D=n.customTabHeight;switch(this.setData(e({},n,{expireTime:u})),T&&this.setData({type:i[T]}),p&&this.setData({buttonType:a[p]}),i[T]||i.OTHER_TYPE){case i.NO_PICTURE_TYPE:this.setData({showCancel:!0,maskClosable:!0});break;case i.SMALL_PICTURE_TYPE:case i.BIG_PICTURE_TYPE:case i.WHOLE_PICTURE_TYPE:case i.NEW_PICTURE_TYPE:this.setData({maskClosable:!0,showCancel:!0,useButtons:!1});break;case i.MIGRATE_DESCRIPTION:this.setData({maskClosable:!0,isMirgate:!0});break;case i.NO_PICTURE_DROPDOWN_TYPE:this.setData({maskClosable:!0,isMirgate:!1,useButtons:!1});default:this.data.isMirgate&&this.setData({isMirgate:!1})}c||(c="确定"),l||(l=function(){o.closeModal()}),l&&(this.bindButtonTap=function(){l(),o.expireTimeTimer&&clearInterval(o.expireTimeTimer)}),!h&&l&&c&&(h=[{type:!0,bindButtonTap:function(){l(),o.expireTimeTimer&&clearInterval(o.expireTimeTimer)},btnText:c}]),h&&!Array.isArray(h)&&(h=[h]),h&&h.length&&h.forEach((function(e,t){e.bindButtonTap?(o["bindButtonTap"+t]=function(){o.closeModal(),e.bindButtonTap()},e.onTap="bindButtonTap"+t):e.onTap="closeModal"})),h&&this.setData({buttons:h}),d&&(this.closeModal=i[T]&&"NO_PICTURE_DROPDOWN_TYPE"===T?function(){o.expireTimeTimer&&clearInterval(o.expireTimeTimer);var e=wx.createAnimation({duration:300,timingFunction:"linear",delay:0});e.translateY(-D).opacity(0).step(),o.setData({animationData:e.export()}),setTimeout((function(){o.setData({show:!1}),o.setData(s),d()}),300)}:function(){o.expireTimeTimer&&clearInterval(o.expireTimeTimer),o.setData({show:!1}),o.setData(s),d()}),this.setData({show:!0},(function(){m&&o.countDown(u,o.closeModal),r&&r()}))}},countDown:function(e,t){var i=this;this.expireTimeTimer=setInterval((function(){if(e<=1)return clearInterval(i.expireTimeTimer),void(t&&t());e-=1,i.setData({expireTime:e})}),1e3)}},created:function(){this.expireTimeTimer&&clearInterval(this.expireTimeTimer),this.isBind||(t.on("SHOW_MODAL",this.showModal.bind(this)),t.on("HIDE_MODAL",this.closeModal.bind(this)),this.isBind=!0)},attached:function(){this.setData(s)},pageLifetimes:{show:function(){this.isBind||(t.on("SHOW_MODAL",this.showModal.bind(this)),t.on("HIDE_MODAL",this.closeModal.bind(this)),this.isBind=!0)},hide:function(){t.off("SHOW_MODAL"),t.off("HIDE_MODAL"),this.isBind=!1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/order/modal/index.js'});require("pages/cinemasub/sub-package/components/order/modal/index.js");$gwx28_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_20 || [];
function gz$gwx28_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row'])
Z([[7],[3,'nodes']])
Z([[7],[3,'row']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'text']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'strong']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'tele']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_20=true;
var x=['./pages/cinemasub/sub-package/components/order/richTag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_20_1()
var cXR=_v()
_(r,cXR)
var hYR=function(c1R,oZR,o2R,gg){
var a4R=_v()
_(o2R,a4R)
var t5R=function(b7R,e6R,o8R,gg){
var o0R=_v()
_(o8R,o0R)
if(_oz(z,3,b7R,e6R,gg)){o0R.wxVkey=1
}
var fAS=_v()
_(o8R,fAS)
if(_oz(z,4,b7R,e6R,gg)){fAS.wxVkey=1
}
var cBS=_v()
_(o8R,cBS)
if(_oz(z,5,b7R,e6R,gg)){cBS.wxVkey=1
}
var hCS=_v()
_(o8R,hCS)
if(_oz(z,6,b7R,e6R,gg)){hCS.wxVkey=1
}
o0R.wxXCkey=1
fAS.wxXCkey=1
cBS.wxXCkey=1
hCS.wxXCkey=1
return o8R
}
a4R.wxXCkey=2
_2z(z,2,t5R,c1R,oZR,gg,a4R,'item','index','')
return o2R
}
cXR.wxXCkey=2
_2z(z,1,hYR,e,s,gg,cXR,'row','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/order/richTag/index.wxml'] = [$gwx28_XC_20, './pages/cinemasub/sub-package/components/order/richTag/index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/order/richTag/index.wxml'] = $gwx28_XC_20( './pages/cinemasub/sub-package/components/order/richTag/index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/order/richTag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/order/richTag/index.js";define("pages/cinemasub/sub-package/components/order/richTag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{content:String,style:String},data:{nodes:null},lifetimes:{attached:function(){var t=this.handleContent(this.data.content);this.setData({nodes:t})}},methods:{onTapLink:function(e){var n=e.target.dataset.href||e.currentTarget.dataset.href;n&&t.goto(n)},onTapTele:function(t){wx.makePhoneCall({phoneNumber:t.target.dataset.tele})},handleContent:function(t){return t&&t.split("\n").map(this.parseMiniTag)},parseMiniTag:function(t){for(var e=/\[(.*?)\]|<tel>(.*?)<\/tel>|{(.*?)::(.*?)}/,n=[],a=t.match(e);a;)n.push({name:"text",child:t.slice(0,a.index)}),void 0!==a[1]?n.push({name:"strong",child:a[1]}):void 0!==a[2]?n.push({name:"tele",child:a[2]}):void 0!==a[3]?n.push({name:"link",child:a[3],link:a[4]}):n.push({name:"text",child:a[0]}),a=(t=t.slice(a.index+a[0].length)).match(e);return t&&n.push({name:"text",child:t}),n}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/order/richTag/index.js'});require("pages/cinemasub/sub-package/components/order/richTag/index.js");