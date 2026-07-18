var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/xuanfa/celebrity/collect-ticket.json'] = {"navigationBarTitleText":"影人云包场","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/celebrity/edit-poster.json'] = {"navigationBarTitleText":"定制邀请海报","disableScroll":false,"usingComponents":{"exception":"../component/exception/_index","selected-poster":"../component/selected-poster/_index"}};
		__wxAppCode__['pages/xuanfa/celebrity/order-detail.json'] = {"navigationBarTitleText":"订单详情","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{"exception":"../../../components/exception/index","ticketDialog":"../component/ticket-dialog/_index"}};
		__wxAppCode__['pages/xuanfa/celebrity/order-list.json'] = {"navigationBarTitleText":"影人云包场订单","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/celebrity/order-page.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"exception":"../../../components/exception/index","custom-navigation":"../../../components/navigation/index"}};
		__wxAppCode__['pages/xuanfa/celebrity/order-result.json'] = {"navigationBarTitleText":"","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/celebrity/order-share.json'] = {"navigationBarTitleText":"包场成功","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{}};
		__wxAppCode__['pages/xuanfa/celebrity/order-ticket.json'] = {"navigationBarTitleText":"我领的票","navigationStyle":"custom","usingComponents":{"exception":"../../../components/exception/index","custom-navigation":"../../../components/navigation/index"}};
		__wxAppCode__['pages/xuanfa/chartered/index.json'] = {"navigationBarTitleText":"云包场","usingComponents":{"exception":"../../../components/exception/index","count-down":"../../../components/count-down/index","receive-list":"../component/receive-list/_index"}};
		__wxAppCode__['pages/xuanfa/chartered/uploadCommentImg.json'] = {"navigationBarTitleText":"上传评论截图","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/cinema-list.json'] = {"navigationBarTitleText":"添加目标影院","usingComponents":{"selected-cinema":"../component/selected-cinema/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/city-list.json'] = {"navigationBarTitleText":"添加目标城市","usingComponents":{"selected-city":"../component/selected-city/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/edit-poster.json'] = {"navigationBarTitleText":"定制邀请海报","disableScroll":false,"usingComponents":{"selected-poster":"../component/selected-poster/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/index.json'] = {"navigationBarTitleText":"云包场","navigationStyle":"custom","disableScroll":true,"usingComponents":{"exception":"../component/exception/_index","custom-navigation":"../../../components/navigation/index","config-select":"../component/config-select/_index","show-my-cloud":"../component/show-my-cloud/_index","cloud-detail-modal":"../component/cloud-detail-modal/_index","marquee":"../component/marquee/_index","custom-price":"../component/custom-price/_index","yoda-slider":"../../../components/yoda-sdk/component/slider/slider","movie-version-select":"../component/movie-version-select/_index","help-detail-modal":"../component/help-detail-modal/_index","booking-date-select":"../component/booking-date-select/_index","celebrity-movie-select":"../component/celebrity-movie-select/_index","celebrity-booking-modal":"../component/celebrity-booking-modal/_index"},"backgroundColor":"#f8f8f8","backgroundColorContent":"#f8f8f8"};
		__wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.json'] = {"navigationBarTitleText":"选择影片","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/order-detail.json'] = {"navigationBarTitleText":"订单详情","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{"selected-cinema":"../component/selected-cinema/_index","selected-city":"../component/selected-city/_index","refund-detail":"../component/refund-detail-dialog/_index","exception":"../../../components/exception/index","transfer-coupon-modal":"../component/transfer-coupon-modal/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/order-list.json'] = {"navigationBarTitleText":"云包场订单","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{"custom-price":"../component/custom-price/_index","transfer-coupon-modal":"../component/transfer-coupon-modal/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/order-share.json'] = {"navigationBarTitleText":"分享红包","usingComponents":{"transfer-coupon-modal":"../component/transfer-coupon-modal/_index"}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/pay-fail.json'] = {"navigationBarTitleText":"购买失败","usingComponents":{}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/scale-info.json'] = {"navigationBarTitleText":"套餐信息","usingComponents":{}};
		__wxAppCode__['pages/xuanfa/cloud-cinema/service-explain.json'] = {"navigationBarTitleText":"云包场使用说明","usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/booking-date-select/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/celebrity-booking-modal/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/celebrity-movie-select/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/cloud-detail-modal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/config-select/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/custom-price/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/exception/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/help-detail-modal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/instructions/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/marquee/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/movie-version-select/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/receive-list/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/refund-detail-dialog/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index","custom-price":"../custom-price/_index"}};
		__wxAppCode__['pages/xuanfa/component/selected-cinema/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/selected-city/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/selected-poster/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/component/show-my-cloud/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index"}};
		__wxAppCode__['pages/xuanfa/component/transfer-coupon-modal/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/xuanfa/coupon/index.json'] = {"navigationBarTitleText":"云包场","usingComponents":{"exception":"../../../components/exception/index","receive-list":"../component/receive-list/_index"}};
		__wxAppCode__['pages/xuanfa/spring-festival/edit-poster.json'] = {"navigationBarTitleText":"分享卡设置","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#FFFFFF","disableScroll":true,"usingComponents":{"selected-poster":"../component/selected-poster/_index"}};
		__wxAppCode__['pages/xuanfa/spring-festival/index.json'] = {"navigationBarTitleText":"买观影券送亲友","navigationStyle":"custom","disableScroll":true,"usingComponents":{"exception":"../../../components/exception/index","custom-navigation":"../../../components/navigation/index","instructions":"../component/instructions/_index"}};
		__wxAppCode__['pages/xuanfa/spring-festival/order-detail.json'] = {"navigationBarTitleText":"","navigationBarTextStyle":"white","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"custom-navigation":"../../../components/navigation/index","selected-cinema":"../component/selected-cinema/_index","selected-city":"../component/selected-city/_index"}};
		__wxAppCode__['pages/xuanfa/spring-festival/order-list.json'] = {"navigationBarTitleText":"购买记录","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{}};
		__wxAppCode__['pages/xuanfa/spring-festival/order-share.json'] = {"navigationBarTitleText":"分享红包","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","disableScroll":true,"usingComponents":{"instructions":"../component/instructions/_index","exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/spring-festival/receive-envelope.json'] = {"navigationBarTitleText":"","navigationBarTextStyle":"white","navigationStyle":"custom","disableScroll":true,"usingComponents":{"custom-navigation":"../../../components/navigation/index","exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/xuanfa/watching-team/index.json'] = {"navigationBarTitleText":"观影团","usingComponents":{"exception":"../../../components/exception/index","count-down":"../../../components/count-down/index"}};
		__wxAppCode__['pages/xuanfa/watching-team/uploadCommentImg.json'] = {"navigationBarTitleText":"上传评论截图","usingComponents":{"exception":"../../../components/exception/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/xuanfa/celebrity/collect-ticket.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/edit-poster.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-page.wxml"]=["./footer.wxml","./pages/xuanfa/template/_modal.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-result.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/celebrity/order-ticket.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/chartered/index.wxml"]=["./footer.wxml","./pages/xuanfa/component/movie-info/_index.wxml","./pages/xuanfa/component/sender-info/_index.wxml",];__WXML_DEP__["./pages/xuanfa/chartered/uploadCommentImg.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/cinema-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/city-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/edit-poster.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/index.wxml"]=["./footer.wxml","./pages/xuanfa/component/booking-item/_index.wxml","./pages/xuanfa/component/goods-item/_index.wxml","./pages/xuanfa/component/special-modal/_index.wxml","./pages/xuanfa/component/time-limit-modal/_index.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/movie-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/order-detail.wxml"]=["./footer.wxml","./tpl/ad-banner.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/order-list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/order-share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/pay-fail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/scale-info.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/cloud-cinema/service-explain.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/coupon/index.wxml"]=["./footer.wxml","./pages/xuanfa/component/movie-info/_index.wxml","./pages/xuanfa/component/sender-info/_index.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/edit-poster.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/order-detail.wxml"]=["./footer.wxml","./tpl/ad-banner.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/order-list.wxml"]=["./footer.wxml","./pages/xuanfa/component/order-item/_index.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/order-share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/spring-festival/receive-envelope.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/watching-team/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/xuanfa/watching-team/uploadCommentImg.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42 || [];
function gz$gwx42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_1)return __WXML_GLOBAL__.ops_cached.$gwx42_1
__WXML_GLOBAL__.ops_cached.$gwx42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'booking-item'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_1);return __WXML_GLOBAL__.ops_cached.$gwx42_1
}
function gz$gwx42_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_2)return __WXML_GLOBAL__.ops_cached.$gwx42_2
__WXML_GLOBAL__.ops_cached.$gwx42_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-item'])
Z([3,'selectGoods'])
Z([a,[3,'goods-item '],[[2,'?:'],[[6],[[7],[3,'goods']],[3,'select']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isLargeWidth']],[1,'large-width-wrapper'],[1,'']]])
Z([[7],[3,'goods']])
Z([[7],[3,'index']])
Z([a,[3,'width: '],[[7],[3,'goodsItemWidth']],[3,'px']])
Z([[2,'>'],[[6],[[7],[3,'goods']],[3,'allReducePay']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_2);return __WXML_GLOBAL__.ops_cached.$gwx42_2
}
function gz$gwx42_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_3)return __WXML_GLOBAL__.ops_cached.$gwx42_3
__WXML_GLOBAL__.ops_cached.$gwx42_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-info'])
Z(z[0])
Z([[7],[3,'isShowCoupon']])
Z([[6],[[7],[3,'movie']],[3,'trailerPoster']])
Z([3,'pub-desc text-ellipsis'])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'pubDesc']],[[2,'||'],[[6],[[7],[3,'movie']],[3,'director']],[[6],[[7],[3,'movie']],[3,'stars']]]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'director']],[[6],[[7],[3,'movie']],[3,'stars']]])
Z([3,'details'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'category']],[[6],[[7],[3,'movie']],[3,'director']]],[[6],[[7],[3,'movie']],[3,'stars']]],[[6],[[7],[3,'movie']],[3,'pubDesc']]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx42_3);return __WXML_GLOBAL__.ops_cached.$gwx42_3
}
function gz$gwx42_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_4)return __WXML_GLOBAL__.ops_cached.$gwx42_4
__WXML_GLOBAL__.ops_cached.$gwx42_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-item'])
Z([3,'gotoOrderDetail'])
Z(z[0])
Z([[7],[3,'order']])
Z([[6],[[7],[3,'order']],[3,'dimTypeDesc']])
Z([[2,'==='],[[6],[[7],[3,'order']],[3,'status']],[1,0]])
Z([3,'bottom-button-wrapper'])
Z([[6],[[7],[3,'order']],[3,'remainTicketText']])
Z([3,'btn-wrapper'])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'canOrderAgain']],[[2,'!'],[[7],[3,'isSpringFestival']]]])
Z([[6],[[7],[3,'order']],[3,'showShareCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'showConfirmCoupon']],[[2,'!'],[[7],[3,'isSpringFestival']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_4);return __WXML_GLOBAL__.ops_cached.$gwx42_4
}
function gz$gwx42_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_5)return __WXML_GLOBAL__.ops_cached.$gwx42_5
__WXML_GLOBAL__.ops_cached.$gwx42_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sender-info'])
Z([[7],[3,'showAvatar']])
Z([[7],[3,'celebrityUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_5);return __WXML_GLOBAL__.ops_cached.$gwx42_5
}
function gz$gwx42_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_6)return __WXML_GLOBAL__.ops_cached.$gwx42_6
__WXML_GLOBAL__.ops_cached.$gwx42_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'special-modal'])
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'special-container'])
Z([3,'special-wrapper'])
Z([[7],[3,'useRules']])
Z([3,'index'])
Z([3,'rule-content'])
Z([[6],[[7],[3,'item']],[3,'isShowMovie']])
Z([[6],[[7],[3,'item']],[3,'rightText']])
Z([[2,'&&'],[[7],[3,'tags']],[[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx42_6);return __WXML_GLOBAL__.ops_cached.$gwx42_6
}
function gz$gwx42_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_7)return __WXML_GLOBAL__.ops_cached.$gwx42_7
__WXML_GLOBAL__.ops_cached.$gwx42_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'time-limit-modal'])
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'time-limit-container'])
Z([[7],[3,'upgradeList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_7);return __WXML_GLOBAL__.ops_cached.$gwx42_7
}
function gz$gwx42_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_8)return __WXML_GLOBAL__.ops_cached.$gwx42_8
__WXML_GLOBAL__.ops_cached.$gwx42_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal'])
Z([[7],[3,'visible']])
Z([3,'doNothing'])
Z([3,'my-modal'])
Z([3,'modal-button'])
Z([[7],[3,'cancelText']])
Z([[7],[3,'okText']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_8);return __WXML_GLOBAL__.ops_cached.$gwx42_8
}
__WXML_GLOBAL__.ops_set.$gwx42=z;
__WXML_GLOBAL__.ops_init.$gwx42=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/xuanfa/component/booking-item/_index.wxml','./pages/xuanfa/component/goods-item/_index.wxml','./pages/xuanfa/component/movie-info/_index.wxml','./pages/xuanfa/component/order-item/_index.wxml','./pages/xuanfa/component/sender-info/_index.wxml','./pages/xuanfa/component/special-modal/_index.wxml','./pages/xuanfa/component/time-limit-modal/_index.wxml','./pages/xuanfa/template/_modal.wxml'];d_[x[0]]={}
d_[x[0]]["booking-item"]=function(e,s,r,gg){
var z=gz$gwx42_1()
var b=x[0]+':booking-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/booking-item/_index.wxml"],"",1)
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
var z=gz$gwx42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["goods-item"]=function(e,s,r,gg){
var z=gz$gwx42_2()
var b=x[1]+':goods-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/goods-item/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-goods',2,'data-index',3,'style',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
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
var m1=function(e,s,r,gg){
var z=gz$gwx42_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["movie-info"]=function(e,s,r,gg){
var z=gz$gwx42_3()
var b=x[2]+':movie-info'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/movie-info/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
else{cI.wxVkey=2
}
cI.wxXCkey=1
_(oD,oH)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx42_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["order-item"]=function(e,s,r,gg){
var z=gz$gwx42_4()
var b=x[3]+':order-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/order-item/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-order',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
else{oD.wxVkey=2
var fE=_n('view')
_rz(z,fE,'class',6,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,10,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(fE,hG)
cF.wxXCkey=1
_(oD,fE)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx42_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["sender-info"]=function(e,s,r,gg){
var z=gz$gwx42_5()
var b=x[4]+':sender-info'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/sender-info/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx42_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["special-modal"]=function(e,s,r,gg){
var z=gz$gwx42_6()
var b=x[5]+':special-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/special-modal/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:touchmove',2,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var hG=_v()
_(oD,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('view')
_rz(z,tM,'class',7,oJ,cI,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,8,oJ,cI,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,9,oJ,cI,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,5,oH,e,s,gg,hG,'item','index','index')
var fE=_v()
_(oD,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx42_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["time-limit-modal"]=function(e,s,r,gg){
var z=gz$gwx42_7()
var b=x[6]+':time-limit-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/component/time-limit-modal/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:touchmove',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,6,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,4,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx42_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["modal"]=function(e,s,r,gg){
var z=gz$gwx42_8()
var b=x[7]+':modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['catchtap',2,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx42_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/booking-item/_index.wxml'] = [$gwx42, './pages/xuanfa/component/booking-item/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/booking-item/_index.wxml'] = $gwx42( './pages/xuanfa/component/booking-item/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/goods-item/_index.wxml'] = [$gwx42, './pages/xuanfa/component/goods-item/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/goods-item/_index.wxml'] = $gwx42( './pages/xuanfa/component/goods-item/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/movie-info/_index.wxml'] = [$gwx42, './pages/xuanfa/component/movie-info/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/movie-info/_index.wxml'] = $gwx42( './pages/xuanfa/component/movie-info/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/order-item/_index.wxml'] = [$gwx42, './pages/xuanfa/component/order-item/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/order-item/_index.wxml'] = $gwx42( './pages/xuanfa/component/order-item/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/sender-info/_index.wxml'] = [$gwx42, './pages/xuanfa/component/sender-info/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/sender-info/_index.wxml'] = $gwx42( './pages/xuanfa/component/sender-info/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/special-modal/_index.wxml'] = [$gwx42, './pages/xuanfa/component/special-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/special-modal/_index.wxml'] = $gwx42( './pages/xuanfa/component/special-modal/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/time-limit-modal/_index.wxml'] = [$gwx42, './pages/xuanfa/component/time-limit-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/time-limit-modal/_index.wxml'] = $gwx42( './pages/xuanfa/component/time-limit-modal/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/template/_modal.wxml'] = [$gwx42, './pages/xuanfa/template/_modal.wxml'];else __wxAppCode__['pages/xuanfa/template/_modal.wxml'] = $gwx42( './pages/xuanfa/template/_modal.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/_celebrity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,i){try{var s=t[o](i),a=s.value}catch(e){return void n(e)}if(!s.done)return Promise.resolve(a).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(a)}("next")}))}}function t(e,t){var n=e||{},r=n.suc,i=n.msg,s=n.data;if(r){var a=s||{},u=a.payUrl,c=a.fallBackStatus,p=a.payType;503!==c&&"wxjspay"===p?function(e,t){var n=this;d.wx2promiseify(wx.requestPayment,o({},JSON.parse(t))).then((function(){!function(e){var t="/pages/xuanfa/celebrity/order-result?orderId="+e;wx.redirectTo({url:t})}(e)})).catch((function(e){"requestPayment:fail cancel"!==e.errMsg&&n.reportError(e)}))}(t,u):wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1})}else wx.showModal({content:i||"服务器异常，请稍后再试",showCancel:!1})}function n(e,t,n){var r=this;return d.wx2promiseify(wx.requestPayment,o({},JSON.parse(e))).then((function(){n("/pages/xuanfa/celebrity/order-result?orderId="+t)})).catch((function(e){"requestPayment:fail cancel"!==e.errMsg&&r.reportError(e),"test"===d.getApiEnv()&&n("/pages/xuanfa/celebrity/order-result?orderId="+t)}))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.submitSkuPay=void 0;var r,o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var s,a=e[Symbol.iterator]();!(r=(s=a.next()).done)&&(n.push(s.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&a.return&&a.return()}finally{if(o)throw i}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},s=(r=e(regeneratorRuntime.mark((function e(t,n){var r,o,i,s,a,u,p;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=d.getApiEnv(),o="",e.prev=2,e.next=5,d.getFingerprint();case 5:o=e.sent,e.next=11;break;case 8:e.prev=8,e.t0=e.catch(2),o="";case 11:return i={openid:d.$user.openId,wxAppId:d.appId},s={cinemaId:r&&c.MERCHANT_INFO[r].cinemaId,poiId:r&&c.MERCHANT_INFO[r].poiId},a={payMoney:n,payPlatform:3},u={channelId:d.channelId,clientType:d.clientType,versionName:d.version,uuid:d.$uuid,fingerprint:o},p={orderId:t,userInfo:JSON.stringify(i),merchantInfo:JSON.stringify(s),payInfo:JSON.stringify(a),clientInfo:JSON.stringify(u)},e.abrupt("return",p);case 17:case"end":return e.stop()}}),e,this,[[2,8]])}))),function(e,t){return r.apply(this,arguments)});exports.submitSkuPay=function(){var n=e(regeneratorRuntime.mark((function e(n){var r,o,i,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=(r=n||{}).orderId,i=r.payMoney,e.next=3,s(o,i);case 3:return a=e.sent,e.abrupt("return",d.request().post("/submit/submitSkuPay.json").host("skuOrder").header({"content-type":"application/x-www-form-urlencoded"}).token().send(a).ta().end().then((function(e){return e.body})).then((function(e){t(e,n.orderId)})));case 5:case"end":return e.stop()}}),e,this)})));return function(e){return n.apply(this,arguments)}}();exports.getCelebritySetting=function(){return d.request().get("/api/celebrity/setting.json").host("promotion").header({"content-type":"application/json"}).token().end().then((function(e){return e.body||{}}))},exports.getCelebrityInfo=function(e,t){return d.request().get("/api/celebrity/movieInfo.json").host("promotion").header({"content-type":"application/json"}).token().query({movieId:e,celebrityId:t}).end().then((function(e){return e.body||{}}))},exports.getCelebrityUserInfo=function(){return d.request().get("/api/celebrity/userInfo.json").host("promotion").token().header({"content-type":"application/json"}).end().then((function(e){return e.body.data||{}}))},exports.getCelebrityDealList=function(e,t){return d.request().get("/api/celebrity/dealList.json").host("promotion").token().header({"content-type":"application/json"}).query({movieId:e,celebrityId:t}).end().then((function(e){return e.body||{}}))},exports.getConditionInfo=function(){return d.request().get("/api/celebrity/condition.json").host("promotion").token().header({"content-type":"application/json"}).end().then((function(e){return e.body||{}}))},exports.getMovieShowDate=function(e){return d.request().get("/api/celebrity/showDate.json").host("promotion").token().header({"content-type":"application/json"}).query({movieId:e}).end().then((function(e){return e.body.data||{}}))},exports.getCelebrityInstructions=function(){return d.request().get("/api/celebrity/instructions.json").host("promotion").header({"content-type":"application/json"}).token().end().then((function(e){return e.body.data||{}}))},exports.getDoingActivity=function(){return d.request().get("/api/celebrity/activity/getDoingActivity.json").host("promotion").header({"content-type":"application/json"}).token().end().then((function(e){return e.body.data||{}}))},exports.getMovieAndCelebrityList=function(e){return d.request().get("/api/celebrity/movieAndCelebrityList.json").host("promotion").header({"content-type":"application/json"}).token().query(e).end().then((function(e){return e.body}))},exports.saveUserShareInfo=function(e){return d.request().post("/api/celebrity/saveUserShareInfo.json").host("promotion").token().send(e).end().then((function(e){return e.body}))},exports.getUserShareSettingInfo=function(e,t){return d.request().get("/api/celebrity/getUserShareSettingInfo.json").host("promotion").header({"content-type":"application/json"}).token().query({movieId:e,celebrityId:t}).end().then((function(e){return e.body||{}}))},exports.shareInfo=function(e){return d.request().get("/api/celebrity/share/shareInfo.json").host("promotion").header({"content-type":"application/json"}).token().query({orderId:e}).end().then((function(e){return e.body||{}}))},exports.saveShareCard=function(e){return d.request().post("/api/celebrity/share/saveShareCard.json").host("promotion").token().send(e).end().then((function(e){return e.body}))},exports.checkSensitiveWords=function(e){return d.request().get("/api/celebrity/checkSensitiveWords.json").host("promotion").header({"content-type":"application/json"}).token().query({words:e,type:1}).end().then((function(e){return e.body.data}))},exports.gotoCelebrityNext=function(e){var t=d.$user||{},n=t.token,r=void 0===n?"":n,s=t.openId,c=void 0===s?"":s,p=(e||{}).movieId;return d.riskWrapper((function(t){var n=i(t,3),s=(n[0],n[1]),y=n[2],l=parseInt(Date.now()/1e3),f=o({},e,{time_stamp:l,version:d.version,appletsFingerprint:JSON.stringify(y),deviceInfoByQQ:JSON.stringify(s),sign:(0,a.default)(u.stringConcat(JSON.stringify(s),c,r,l,p))});return d.request().post("/api/celebrity/activity/next.json").host("promotion").header({token:r,uuid:d.$uuid,openId:c,clientType:9}).send(f).query({channelVersion:d.version}).end().then((function(e){return e.body}))}))},exports.cancelActivity=function(e){return d.request().post("/api/celebrity/activity/cancel.json").host("promotion").token().send({activityCode:e}).end().then((function(e){return e.body.data}))},exports.celebrityOrderList=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return d.request().get("/api/celebrity/order/orderList.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,offset:e,limit:t,timestamp:n}).end().then((function(e){return e.body}))},exports.receiveTicketList=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return d.request().get("/api/celebrity/ticket/receiveTicketList.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,offset:e,limit:t,timestamp:n}).end().then((function(e){return e.body}))},exports.orderDetailInfo=function(e){return d.request().get("/api/celebrity/order/orderDetail.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,orderId:e}).end().then((function(e){return e.body}))},exports.orderTicketList=function(e){return d.request().get("/api/celebrity/order/orderTicketList.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,activityId:e}).end().then((function(e){return e.body}))},exports.orderTicketFailList=function(e){return d.request().get("/api/celebrity/order/orderTicketFailList.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,activityId:e}).end().then((function(e){return e.body}))},exports.getTicketDetail=function(e){return d.request().get("/api/celebrity/ticket/ticketDetail.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,id:e}).end().then((function(e){return e.body}))},exports.getActivityInfo=function(e){return d.request().get("/api/celebrity/activity/activityInfo.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query(o({channelId:d.channelId},e)).end().then((function(e){return e.body}))},exports.register=function(e){var t=d.getPropSafely("$user",d,{}),n=t.token,r=void 0===n?"":n,s=t.openId,c=void 0===s?"":s,p=d.getPropSafely("$location",d,{}),y=p.city,l=void 0===y?{}:y,f=p.latitude,h=p.longitude,v=e.activityCode;return d.riskWrapper((function(t){var n=i(t,3),s=(n[0],n[1]),p=n[2],y=parseInt(Date.now()/1e3),b=o({time_stamp:y,version:d.version,appletsFingerprint:JSON.stringify(p),deviceInfoByQQ:JSON.stringify(s),sign:(0,a.default)(u.stringConcat(JSON.stringify(s),c,r,y,v))},e);return l.id&&(b.cityId=l.id),(f||h)&&(b.location=JSON.stringify({longitude:h,latitude:f})),d.request().post("/api/celebrity/activity/register.json").host("promotion").header({channelId:d.channelId,token:d.$user.token,uuid:d.$uuid,openId:c,clientType:9}).send(b).end().then((function(e){return e.body}))}))},exports.getShareCardInfo=function(e){return d.request().get("/api/celebrity/share/shareInfo.json").host("promotion").header({"content-type":"application/json",token:d.$user.token}).query({channelId:d.channelId,orderId:e}).end().then((function(e){return e.body}))},exports.fetchActivity=function(e){return d.request().get("/api/celebrity/activity/detail.json").host("promotion").token().query({activityCode:e}).end().then((function(e){return e.body}))},exports.fetchSessionList=function(e){return d.request().get("/api/celebrity/activity/shows.json").host("promotion").token().query({activityCode:e}).end().then((function(e){return e.body}))},exports.fetchCancelActivity=function(e){return d.request().post("/api/celebrity/activity/cancel.json").host("promotion").header({"content-type":"application/x-www-form-urlencoded"}).token().send({activityCode:e}).end().then((function(e){return e.body}))},exports.submitSkuOrder=function(e,t){return d.request().post("/submit/submitSkuOrder.json").header({"content-type":"application/x-www-form-urlencoded"}).token().host("skuOrder").send(e).ta().end().then((function(e){return e.body})).then((function(e){var r=e.suc,o=e.data,i=e.msg;if(r){var s=o||{},a=s.payUrl,u=s.orderId;if(503===s.fallBackStatus)return void wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1});n(a,u,t)}else wx.showToast({title:i||"服务器异常，请稍后再试",icon:"none",duration:2e3})}))},exports.requestPayment=n,exports.fetchPayResult=function(e){return d.request().get("/api/celebrity/order/payResult.json").host("promotion").token().query({orderId:e}).end().then((function(e){return e.body}))};var a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../scripts/md5")),u=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../scripts/utils")),c=require("./constant/_celebrity"),d=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/_celebrity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/_cloud-cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t){var n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],i=arguments[3];return new Promise((function(a,s){if(e){var u=o({},JSON.parse(e),{success:function(e){var o="/pages/xuanfa/"+(n?"spring-festival":"cloud-cinema")+"/order-share?orderId="+t;i?wx.redirectTo({url:o}):r.goto(o)},fail:function(e){},complete:function(e){e.errMsg&&-1!==e.errMsg.indexOf("cancel")?s(e):a(e)}});wx.hideLoading(),wx.requestPayment(u)}else s("支付异常 url",e)}))}function t(e){return r.request().post("/goods/trade/order/"+e+"/wx/pay/request.json").host("api").header("token",r.$user.token).query({uuid:r.$uuidV2}).send({userid:r.$user.userId,channelId:r.channelId,clientType:4,ci:r.$location.city?r.$location.city.id:1,openid:r.$user.openId,wxAppId:r.appId,disOrderId:e,lat:r.$location.latitude,lng:r.$location.longitude}).end()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.submitSellOrder=void 0;var n,o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e};exports.submitSellOrder=(n=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function o(r,i){try{var a=t[r](i),s=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(n){var o,i,a,s,u,d,p,c,l,h,f,y,v,m,g,I,q,k,b,j=this;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.dealId,i=n.quantity,a=n.allNeedPay,s=n.movieId,u=n.movieName,d=n.helpUserRelationMaterialId,p=n.receiveType,c=n.limitType,l=n.limitContent,h=n.dimType,f=void 0===h?0:h,y=n.dimTypeDesc,v=n.isSpringFestival,m=void 0!==v&&v,g=n.rankId,I=void 0===g?"":g,t.next=3,r.deviceInfoByQQ().catch((function(e){return j.reportError(e)}));case 3:return q=t.sent,k={userPhone:r.$user.mobile,dealList:JSON.stringify([{dealId:o,quantity:i}]),payMoney:a,movieId:s,movieName:u,helpUserRelationMaterialId:d,bizInfo:JSON.stringify({source:"wxapp",limitType:c,limitContent:l,dimType:f,receiveType:p,rankId:I}),openid:r.$user.openId,channelId:r.channelId,clientType:"wechat_small_program",ci:r.$location.city?r.$location.city.id:1,wxAppId:r.appId,deviceInfoByQQ:q},b=r.page(),t.abrupt("return",r.request().post("/trade/submitSellOrder.json").header("token",r.$user.token).header("content-type","application/x-www-form-urlencoded").query({userid:r.$user.userId,client:"iphone",uuid:r.$uuidV2||r.$user.openId}).send(k).host("api").ta().end().then((function(t){var n=t.body,o=n.success,r=n.errMsg,i=n.data;if(o){var a=i.url,u=i.disOrderId;return 503===i.fallBackStatus?void wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1}):(b.stats("order","b_movie_smv0meu3_bo",{movie_id:s,order_id:u,type:y},"c_movie_3iz5yi5f"),e(a,u,m,I))}b.toast(r||"服务器异常，请稍后再试")})));case 7:case"end":return t.stop()}}),t,this)}))),function(e){return n.apply(this,arguments)});exports.movieDetail=function(e){var t=(r.$user||{}).token;return r.request().get("/api/springfestival/movie/detail.json").host("promotion").query({movieId:e}).header({"content-type":"application/x-www-form-urlencoded",token:t}).end().then((function(e){return e.body.data||{}}))},exports.wordsScreen=function(e,t,n){return r.request().get("/api/envelope/wordsScreen.json").host("promotion").query({movieId:t,words:e,type:1,wordsScreenType:n}).header({"content-type":"application/json"}).end().then((function(e){return e.body}))},exports.getInstructions=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;return r.request().get("/api/springfestival/extendInfo/instructions.json").host("promotion").query({orderType:32,subType:e}).header({"content-type":"application/x-www-form-urlencoded"}).end().then((function(e){return e.body.data.instructions}))},exports.getInstructionsV2=function(){return r.request().get("/api/springfestival/extendInfo/instructionsV2.json").host("promotion").header({"content-type":"application/x-www-form-urlencoded"}).end().then((function(e){return e.body.data}))},exports.getInstructionsV3=function(){return r.request().get("/api/springfestival/extendInfo/instructionsV3.json").host("promotion").header({"content-type":"application/x-www-form-urlencoded"}).end().then((function(e){return e.body.data}))},exports.getInstructionsV4=function(){return r.request().get("/api/springfestival/extendInfo/instructionsV4.json").host("promotion").header({"content-type":"application/x-www-form-urlencoded"}).end().then((function(e){return e.body.data}))},exports.getGoodsCardList=function(e,t){return r.request().get("/api/envelope/getGoodsCards.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({dealId:e,quantity:t,channelId:r.channelId,uuid:r.$uuidV2||""}).end().then((function(e){return e.body.data}))},exports.mulSkuPreOrder=function(e){return r.request().post("/gprice/mulSkuPreOrder.json").host("api").header({"content-type":"application/x-www-form-urlencoded",token:r.$user.token}).send({channelId:r.channelId,dealsInfo:JSON.stringify(e)}).ta().end().then((function(e){return e.body.data}))},exports.getScaleList=function(e){return r.request().get("/api/envelope/getScaleList.json").query({poiId:e}).host("promotion").header({"content-type":"application/json",token:r.$user.token}).end().then((function(e){return e.body.data}))},exports.getDealList=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,o="develop"===__wxConfig.envVersion;return e||(e=o?163578014:158640343),r.request().get("/goods/queryDealList.json").header({token:r.$user.token}).query({channel:18,poiId:e,categoryId:51,channelId:r.channelId,pageSource:n,relateMovieId:t}).host("api").decrawler().then((function(e){return e.body.data.data}))},exports.getTicketNumberList=function(){return r.request().get("/api/envelope/getTicketNumberList.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).end().then((function(e){return e.body.data}))},exports.getMaterial=function(e,t){return r.request().get("/api/envelope/getMaterial.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e,materialId:t}).end().then((function(e){return e.body.data}))},exports.getDetailMarquee=function(e){return r.request().get("/api/springfestival/purchase/detail/marquee.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e}).end().then((function(e){return e.body.data}))},exports.getDetailMarqueeV2=function(e){return r.request().get("/api/springfestival/purchase/detail/marqueeV2.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e}).end().then((function(e){return e.body.data}))},exports.detailList=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return r.request().get("/api/springfestival/purchase/detail/list.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e,timestamp:t,offset:20*(n-1),limit:20}).end().then((function(e){return e.body}))},exports.detailListV2=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return r.request().get("/api/springfestival/purchase/detail/listV2.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e,timestamp:t,offset:20*(n-1),limit:20}).end().then((function(e){return e.body}))},exports.additionList=function(e,t,n){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0;return r.request().get("/api/springfestival/purchase/detail/additionList.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e,rankId:t,timestamp:n,offset:20*(o-1),limit:20}).end().then((function(e){return e.body}))},exports.getReceiveType=function(e){return r.request().get("/api/envelope/getReceiveType.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({movieId:e,apiVersion:"v1"}).end().then((function(e){return e.body}))},exports.getComingMovies=function(e){return r.request().get("/mmdb/movie/v2/list/rt/order/coming.json").query({ci:e,limit:10}).header({token:r.$user.token,"content-type":"application/json"}).end().then((function(e){return e.body.data}))},exports.isPreLockBox=function(e){return r.request().get("/api/springfestival/movie/isPreLockBox.json").host("promotion").query({movieId:e}).header({"content-type":"application/json"}).end().then((function(e){return e.body.data}))},exports.retryOrder=function(e,t){return r.request().post("/api/springfestival/order/retrySubmit.json").host("promotion").send({orderId:parseInt(e),movieId:t}).header({token:r.$user.token}).end().then((function(e){return e.body.data}))},exports.searchMovie=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:200;return r.request().get("/api/springfestival/movie/search.json").host("promotion").query({name:e,ci:0,page:t,pageSize:n}).header({token:r.$user.token,"content-type":"application/json"}).end().then((function(e){return e.body.data}))},exports.preOrder=function(e,t,n,o,i,a){return r.request().get("/gprice/preOrder.json").header({token:r.$user.token,"x-ta":1}).query({dealId:e,quantity:t,promotionId:n,price:i,category:o,channelId:r.channelId,uuid:r.$uuidV2||"",movieId:a}).host("api").ta().end().then((function(e){return e.body.data.pricePackage}))},exports.orderCheck=function(e){return r.request().post("/api/springfestival/order/orderCheck.json").host("promotion").header({token:r.$user.token}).send(o({},e,{type:2})).end().then((function(e){return e.body}))},exports.getInvitationInfo=function(e,t){return r.request().get("/api/springfestival/order/invitation.json").host("promotion").header({"content-type":"application/json"}).query({movieId:e,activitySubType:t}).end().then((function(e){return e.body.data}))},exports.getPopularityInlet=function(){return r.request().get("/api/springfestival/popularity/inlet.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).end().then((function(e){return e.body.data}))},exports.cinemaList=function(e,t){var n=this,o={cityId:t,limit:20,offset:20*(e-1),channelId:r.channelId,userid:r.$user.userId};return r.request().get("/mmcs/cinema/v1/select/cinemas.json").host("api").header({token:r.$user.token}).query(o).ta().end().then((function(e){return e.body.data})).catch((function(e){return n.reportError(e)}))},exports.searchCinema=function(e,t,n){var o=this;return r.request().get("/mmdb/search/integrated/keyword/v1/list.json").host("api").config("key","search").query({token:r.$user.token,keyword:e,limit:20,offset:20*(n-1),stype:JSON.stringify([{type:2}]),iscorrected:!1,ci:t,channelId:r.channelId,almtype:-1}).end().then((function(e){return e.body.data})).catch((function(e){return o.reportError(e)}))},exports.getUserInfo=function(e,t){return r.request().get("/api/springfestival/user/getUserInfo.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({activitySubType:e,orderId:t}).end().then((function(e){return e.body.data}))},exports.saveShareInfo=function(e){return r.request().post("/api/springfestival/order/saveShareInfo.json").host("promotion").header({token:r.$user.token}).send(e).end().then((function(e){return e.body.data}))},exports.postersByMovieId=function(e){return r.request().get("/api/springfestival/poster/postersByMovieId.json").query({movieId:e}).host("promotion").header({"content-type":"application/json"}).end().then((function(e){return e.body.data}))},exports.invoiceEntrance=function(){var e=this;return r.request().get("/api/springfestival/invoice/entrance.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({channelId:r.channelId,businessType:13}).end().then((function(e){return e.body.data})).catch((function(t){return e.reportError(t)}))},exports.bgColorByPoster=function(e){return r.request().get("/api/springfestival/poster/backgroundColorByPoster.json").query({posterUrl:e}).host("promotion").header({"content-type":"application/json"}).end().then((function(e){return e.body.data}))},exports.shareInfo=function(e,t){var n=this;return r.request().get("/api/springfestival/order/shareInfo.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({orderId:e,channelId:r.channelId,activitySubType:t}).end().then((function(e){return e.body.data})).catch((function(e){return n.reportError(e)}))},exports.orderList=function(e,t){var n=this;return r.request().get("/api/springfestival/order/list.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({channelId:r.channelId,orderType:32,page:e,pageSize:10,activitySubType:t}).end().then((function(e){return e.body.data})).catch((function(e){return n.reportError(e)}))},exports.orderListV2=function(e,t){var n=this,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return r.request().get("/api/springfestival/order/listV2.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({channelId:r.channelId,offset:e,limit:t,timestamp:o}).end().then((function(e){return e.body})).catch((function(e){return n.reportError(e)}))},exports.orderDetail=function(e){var t=this;return r.request().get("/api/springfestival/order/detail.json").host("promotion").header({"content-type":"application/json",token:r.$user.token}).query({orderId:e}).end().then((function(e){return e.body.data})).catch((function(e){return t.reportError(e)}))},exports.orderDetailV2=function(e){var t=this;return r.request().get("/api/springfestival/order/detailV2.json").host("promotion").header({"content-type":"application/json",token:r.$user.token,channelId:r.channelId}).query({orderId:e,channelId:r.channelId}).end().then((function(e){return e.body.data})).catch((function(e){return t.reportError(e)}))},exports.submitPay=function(n){var o=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return t(n).then((function(t){t.body.error&&reject(new Error(t.body.error.message));var r=t.body.data,i=r.url;return 503===r.fallbackStatus&&wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼专业版APP继续购票吧！",showCancel:!1}),e(i,n,o)}))},exports.cacheSharePicture=function(e,t){return r.request().post("/api/springfestival/order/cacheSharePicture.json").host("promotion").send({sharePictureUrl:e,orderId:Number(t)}).end()},exports.movieActivity=function(){var e=this;return r.request().get("/api/springfestival/movie/movieActivity.json").host("promotion").header({"content-type":"application/json"}).query({cityId:r.$location.city?r.$location.city.id:1}).end().then((function(e){return e.body.data})).catch((function(t){return e.reportError(t)}))},exports.getDefaultMovie=function(e){var t=this;return r.request().get("/api/springfestival/movie/defaultMovie.json").host("promotion").header({"content-type":"application/json"}).query({movieId:e,cityId:r.$location.city?r.$location.city.id:1}).end().then((function(e){return e.body.data})).catch((function(e){return t.reportError(e)}))},exports.sendFriendFormBackground=function(e){var t=this;return r.request().get("/api/springfestival/extendInfo/sendFriendFormBackground.json").host("promotion").header({"content-type":"application/json"}).end().then((function(e){return e.body.data||{}})).catch((function(e){return t.reportError(e)}))},exports.fetchReceiveList=function(e,t,n,o,i){var a={activityCode:e,offset:n,limit:o};return t&&(a.orderId=t),i&&(a.time=i),r.request().get("/api/springfestival/orderWall/getReceiveRecordList.json").query(a).host("promotion").header({"content-type":"application/json"}).end().then((function(e){return e.body||{}}))},exports.fetchPreviewVideo=function(e){return r.request().get("/mmdb/movie/"+e+"/videos.json").header({"content-type":"application/json",uuid:r.$uuidV2,channelId:r.channelId}).query({token:r.$user.token}).host("api").decrawler().then((function(e){return e&&e.body&&e.body.vlist&&e.body.vlist[0]||{}}))},exports.getDimType=function(e){return r.request().get("/api/springfestival/movie/getDimType.json").header({"content-type":"application/json"}).query({movieId:e}).host("promotion").end().then((function(e){return e&&e.body}))},exports.getUseDetailJumperUrl=function(){return"https://piaofang.maoyan.com/asgard/cloud-cinema/receive-type?imageUrl="+encodeURIComponent("https://p0.pipi.cn/rock/prod/common/image/0b0bbe8bdfc13cecb76e73425b393c1a.png?imageMogr2/quality/85")},exports.manualConversion=function(e){return r.request().post("/api/springfestival/order/manualConversion.json").host("promotion").header("content-type","application/x-www-form-urlencoded").token().send({orderId:e,channelId:r.channelId}).end().then((function(e){return e.body}))};require("../../scripts/config");var r=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/_cloud-cinema.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/_shared.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(o,i){try{var s=r[o](i),u=s.value}catch(e){return void t(e)}if(!s.done)return Promise.resolve(u).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(u)}("next")}))}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserNickName=exports.toggleWish=void 0,exports.formatByByte=function(e,r){if(n.getStringByteLength(e)<=r)return e;for(var t="",o=0;o<e.length&&!((r-=n.getStringByteLength(e[o]))<0);o++)t+=e[o];return t+"…"};var r,t=require("../../scripts/movie"),n=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../scripts/utils")),o=getApp();exports.toggleWish=(r=e(regeneratorRuntime.mark((function r(n,i){var s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=!1,r.next=3,o.checkLogin({success:function(){var r=e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return"post"===n&&wx.vibrateShort(),e.next=3,(0,t.movieWish)({method:n,movieId:i}).then((function(e){if(e){var r=e.data&&e.data.id;s=String(r)===String(i);var t={custom:{movie_id:i,type:"",index:""}};o.page().stats("b_27362wna",t)}if(!s)throw new Error("/mmdb/v1/wish.json 云包场标记想看失败")}));case 3:case"end":return e.stop()}}),e,void 0)})));return function(){return r.apply(this,arguments)}}()});case 3:return r.abrupt("return",s);case 4:case"end":return r.stop()}}),r,void 0)}))),function(e,t){return r.apply(this,arguments)}),exports.getUserNickName=function(){var e=o.getPropSafely("$systemInfo.SDKVersion",o),r="";return new Promise((function(t){n.compareVersion(e,"2.10.4")>=0?wx.getUserProfile({desc:"nickName",success:function(e){r=e.userInfo.nickName,t(r)}}):((r=o.getPropSafely("$user.wxUserInfo.userInfo.nickName",o,""))||o.page().toast("当前微信版本过低，请升级微信",1e4),t(r))}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/_shared.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(r,t){var e=void 0,n=void 0,o=void 0,a=void 0,u=void 0,i=void 0;if(/^hsl\((\d+)\,(\d+)%\,(\d+)%\)$/.test(r)){if(RegExp.$1>=0&&RegExp.$1<=360&&RegExp.$2>=0&&RegExp.$2<=100&&RegExp.$3>=0&&RegExp.$3<=100){if(a=RegExp.$1/360,u=RegExp.$2/100,i=RegExp.$3/100,0==u)e=i,n=i,o=i;else{var d=function(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+(t-r)*(2/3-e)*6:r},s=i<.5?i*(1+u):i+u-i*u,h=2*i-s;e=d(h,s,a+1/3),n=d(h,s,a),o=d(h,s,a-1/3)}return"rgb("+Math.round(255*e)+", "+Math.round(255*n)+", "+Math.round(255*o)+", "+t+")"}return r}return r}function t(r){try{var t=r.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*([\d\.]+)?\)/);return t?{r:parseInt(t[1],10),g:parseInt(t[2],10),b:parseInt(t[3],10),a:void 0!==t[4]?parseFloat(t[4]):1}:{r:0,g:0,b:0,a:0}}catch(r){throw new Error("Invalid RGBA format")}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatCountdownTime=function(r){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(r<=0)return t?"00:00:00":"00:00";var e=Math.floor(r/3600),n=Math.floor(r%3600/60),o=Math.floor(r%60),a="",u="",i="";return a=0===e?"00":e<=9?"0"+e:""+e,u=0===n?"00":n<=9?"0"+n:""+n,i=0===o?"00":o<=9?"0"+o:""+o,t?a+":"+u+":"+i:u+":"+i},exports.formatWriteText=function(r){return(r=r.replace(/(^\s*)|(\s*$)/g,"")).replace(/\s+/g," ")},exports.testEmoji=function(r){return/[\uD800-\uDBFF][\uDC00-\uDFFF]|\u261d/.test(r)},exports.byteLength=function(r){var t=0;if(r.length<=0)return t;for(var e=0;e<r.length;e++)t+=r.charCodeAt(e)>255?2:1;return t},exports.hexToHsb=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,o=parseInt(t.slice(1,3),16),a=parseInt(t.slice(3,5),16),u=parseInt(t.slice(5,7),16),i=Math.max(o,a,u),d=Math.min(o,a,u),s=i-d,h=void 0,p=void 0,f=void 0;return f=(i/255+d/255+e/100)/2,p=0===i?0:s/i,o===i?h=(0!==s?(a-u)/s:0)+(a<u?6:0):a===i?h=2+(0!==s?(u-o)/s:0):u===i&&(h=4+(0!==s?(o-a)/s:0)),(h=Math.round(60*h))<0&&(h+=360),r("hsl("+h+","+(p=Math.round(100*p))+"%,"+(f=Math.round(100*f))+"%)",n)},exports.formatWeek=function(r){return["周日","周一","周二","周三","周四","周五","周六"][new Date(r).getDay()]},exports.blendColors=function(r,e){try{var n=t(r),o=t(e),a=o.a+n.a*(1-o.a);if(0===a)return;return"rgba("+Math.round((o.r*o.a+n.r*n.a*(1-o.a))/a)+", "+Math.round((o.g*o.a+n.g*n.a*(1-o.a))/a)+", "+Math.round((o.b*o.a+n.b*n.a*(1-o.a))/a)+", "+a.toFixed(2)+")"}catch(r){return}}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/_watching-team.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.apply=function(t){return e.request().get("/api/movie/viewing/group/apply.json").host("viewing").query({activityId:t}).header({"content-type":"application/json",token:e.$user.token}).end().then((function(e){return e.body.data}))},exports.register=function(t,n){return e.request().post("/api/movie/viewing/group/register.json").host("viewing").header({token:e.$user.token,openId:e.$user.openId}).query(t).send(n).end().then((function(e){return e.body}))},exports.saveImage=function(t,n){return e.request().post("/api/movie/viewing/group/saveImage.json").host("viewing").header({"content-type":"application/json",token:e.$user.token}).send({activityId:t,image:n}).end().then((function(e){return e.body}))},exports.getImage=function(t){return e.request().get("/api/movie/viewing/group/getImage.json").host("viewing").query({activityId:t}).header({"content-type":"application/json",token:e.$user.token}).end().then((function(e){return e.body.data}))},exports.sensitiveWord=function(t){return e.request().get("/api/envelope/wordsScreen.json").host("promotion").query({words:t,type:1}).header({"content-type":"application/x-www-form-urlencoded"}).end().then((function(e){return e.body.data}))};var e=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/_watching-team.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/constant/_celebrity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,T,E){return T in e?Object.defineProperty(e,T,{value:E,enumerable:!0,configurable:!0,writable:!0}):e[T]=E,e}Object.defineProperty(exports,"__esModule",{value:!0});var T,E,t,S,A,o,I,c,_,s,D=exports.ORDER_STATUS={WAITINGPAY:0,BEINGTICKET:1,PAYSUCCESS:2,COMPLETED:3,BEINGREFUND:4,REFUNDED:5,REFUNDFAIL:6},i=(exports.ORDER_STATUS_NAME_MAP=(e(T={},D.WAITINGPAY,"未支付"),e(T,D.PAYSUCCESS,"支付成功"),e(T,D.COMPLETED,"已完成"),e(T,D.REFUNDED,"已退款"),e(T,D.BEINGREFUND,"退款中"),e(T,D.REFUNDFAIL,"退款失败"),e(T,D.BEINGTICKET,"正在出票"),T),exports.ORDER_STATUS_COLOR_MAP=(e(E={},D.WAITINGPAY,"#EB0029"),e(E,D.PAYSUCCESS,"#777777"),e(E,D.COMPLETED,"#777777"),e(E,D.REFUNDED,"#FD9C00"),e(E,D.BEINGREFUND,"#FD9C00"),e(E,D.REFUNDFAIL,"#FD9C00"),e(E,D.BEINGTICKET,"#EB0029"),E),exports.TICKET_COLLECT_STATUS={NOCOMPLETED:0,FINISHED:1}),N=(exports.TICKET_COLLECT_STATUS_NAME_MAP=(e(t={},i.NOCOMPLETED,"领票成功"),e(t,i.FINISHED,"已完成"),t),exports.REFUND_STATUS={NOREFUND:0,ONGOING:1,SUCCESS:2,FAIL:3}),r=(exports.REFUND_STATUS_NAME_MAP=(e(S={},N.NOREFUND,"未退款"),e(S,N.ONGOING,"退款中"),e(S,N.SUCCESS,"已退款"),e(S,N.FAIL,"退款失败"),S),exports.ALL_REFUND_STATUS_NAME_MAP=(e(A={},N.NOREFUND,"未退款"),e(A,D.BEINGREFUND,"退款中"),e(A,D.REFUNDED,"已退款"),e(A,D.REFUNDFAIL,"退款失败"),A),[{key:"movieName",label:"包场影片",hasBottomBorder:!0}]),p=[{key:"payTotalAmountDesc",label:"实付金额"},{key:"dealTypeDesc",label:"包场类型"},{key:"successTicketDesc",label:"出票成功",hasBottomBorder:!0,clickFunc:"ticketDialogClick"}],a=[{key:"orderTimeDesc",label:"下单时间"},{key:"orderId",label:"订单编号"}],l=(exports.ORDER_DETAIL_WAITING_PAY_LIST=[].concat(r,[{key:"payTotalAmountDesc",label:"需付金额"},{key:"dealTypeDesc",label:"包场类型"},{key:"successTicketDesc",label:"包场数量",clickFunc:"ticketDialogClick"}]),exports.ORDER_DETAIL_SUCCESS_TICKET_LIST=[].concat(r,p,a),exports.ORDER_DETAIL_FAIL_TICKET_LIST=[].concat(r,p,[{key:"failTicketDesc",label:"出票失败",hasBottomBorder:!0,clickFunc:"ticketDialogClick"}],a),exports.ORDER_DETAIL_ALL_FAIL_TICKET_LIST=[].concat(r,[{key:"payTotalAmountDesc",label:"实付金额"},{key:"dealTypeDesc",label:"包场类型",hasBottomBorder:!0}],a),exports.APPLY_STATUS={NOAPPLY:0,HASAPPLIED:1,ISSUED:2,IGNORE:3}),O=(exports.APPLY_STATUS_TITLES_MAP=(e(o={},l.NOAPPLY,{title:"火热领票中",desc:"每人限领一张"}),e(o,l.HASAPPLIED,{title:"已提交报名申请",desc:"请耐心等待邀请人确认～"}),e(o,l.ISSUED,{title:"已领取成功！",desc:"恭喜领到1张影票，快去观影吧"}),e(o,l.IGNORE,{title:"很遗憾，你没有领到电影票",desc:"下次备注更多信息，方便邀请人确认"}),o),exports.ACTIVITY_STATUS={ONGOING:1,END:2,COMPLATED:3}),L=(exports.ACTIVITY_STATUS_TITLES_MAP=(e(I={},O.END,{title:"来晚了，活动已结束",desc:"下次早点来哦～"}),e(I,O.COMPLATED,{title:"来晚了，票已被领完",desc:"下次早点来哦～"}),I),exports.SHOW_STATUS={END:1,ONGOING:0},exports.SEND_STATUS={END:1,ONGOING:0},exports.SHOW_TIME_TYPE={ALL:1,HOT:2}),C=(exports.SHOW_TIME_TYPE_DESC=(e(c={},L.ALL,"全部时段"),e(c,L.HOT,"黄金时段"),c),exports.FIND_SHOW_STATUS={WILL_START:0,FINDING:1,FAIL:2,SUCCESS:3,NO_SHOW:4},exports.LOCK_SUBMIT_STATUS={WILL_START:0,LOCKING:1,LOCK_SUCCESS:2,LOCK_FAIL:3},exports.ORDER_SHARE_TYPE=(e(_={},"movie",1),e(_,"celebrity",2),e(_,"mystery-box",3),_),exports.ORDER_SHARE_TYPE_MAP={1:"movie",2:"celebrity",3:"mystery-box"},exports.DEAL_TYPE_MAP={small:1,big:2,celebrity:3,mysteryBox:4},exports.grayIIcon="//p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5c8b0e323e795be70dd951f1c54dfc7.png?imageMogr2/thumbnail/40x40%3E",exports.LOCK_SEAT_STATUS={WAIT:0,START:1,SUCCESS:2,FAIL:3},exports.ISSUE_STATUS={NOPAY:0,START:1,SUCCESS:2,FAIL:3});exports.ISSUSE_STATUS_CONFIG=(e(s={},C.NOPAY,{icon:"https://obj.pipi.cn/festatic/common/image/77437968b74299bb5214075497ebdebc.gif",text:"支付成功，正在出票…"}),e(s,C.START,{icon:"https://obj.pipi.cn/festatic/common/image/77437968b74299bb5214075497ebdebc.gif",text:"支付成功，正在出票…"}),e(s,C.SUCCESS,{icon:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5c3d615d6e3819bfb53ab0d99579a4b.png?imageMogr2/thumbnail/2500x2500%3E",text:"出票成功"}),e(s,C.FAIL,{icon:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5c3d615d6e381fae554a7ec55221176.png?imageMogr2/thumbnail/2500x2500%3E",text:"出票失败，请稍后重试"}),s),exports.ORDER_MODAL_TYPE={TIME_OUT:1,LOCK_SEAT:2,RISK:3},exports.MERCHANT_INFO={test:{cinemaId:21,poiId:796845},staging:{cinemaId:5440,poiId:2418248},prod:{cinemaId:5440,poiId:2418248}}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/constant/_celebrity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/constant/_coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={BONUS_TYPES:{MOVIE_SEAT:1,VOD:2,XUANFA_SHARE:3},BONUS_STATUS:{SUCCESS:0,EXPIRED:1,EMPTY:2,HAS_DRAW:4,DEFAULT:5,DISABLED:31},BONUS_STATUS_MAP:{receiveSuccess:0,end:1,empty:2,received:4},BONUS_STATUS_RESULT:{0:"已领取成功!",1:"很遗憾，活动已结束",2:"很遗憾，观影红包已抢光",4:"已领取成功!",5:"参与人数太多",6:"申请名额已满",30:"您已经参与过此活动",31:"券已作废"},BONUS_STATUS_TIP:{0:"观影红包已发放至您的猫眼账户",1:"下次早点来哦~",2:"下次早点来哦~",4:"观影红包已发放至您的猫眼账户",5:"请稍后再来哦~",6:"工作人员正在加紧确认中，请稍后再试试哦～",30:"本次领取失败！",31:""},DEFAULT_AVATAR:"//p1.meituan.net/moviemachine/8868fab453734f2dbee8e87cdbbc3d513718.png",DEFAULT_BG_COLOR:"#424242",DEFAULT_NICKNAME:"神秘好友",ACTIVITY_TYPE:{CHARTERED:0,VIEWING:1,PRE:2},COUPON_STATUS:{CAN_APPLY:1,FAIL:2,SUCCESS:3,EXPIRED:4,EMPTY:5,APPLY_SUCCESS:6,OVER_APPLY:7,BOUGHT:8,DISABLED:10},COUPON_MESSAGE:{VIEWING:"报名后需审核，通过后方可获得免费观影资格~",CHARTERED_SUCCESS:"免费送您一个观影红包，快去领取看电影吧！",CHARTERED_DEFAULT:"邀您一起看电影，快来领取观影红包吧！"},WATCHING_TEAM_STATUS_TIP:{1:"",2:"下次早点来呀~",3:"观影红包已发放至报名账户，快去看电影吧",4:"下次早点来哦~",5:"下次早点来哦~",6:"我们将尽快审核，结果将通过微信订阅消息通知~",7:"请稍后再来哦~"},STATUS_TIP:[{1:"",2:"下次备注更多信息，方便邀请人确认",3:"观影红包已发放至您的猫眼账户",4:"下次早点来哦~",5:"下次早点来哦~",6:"邀请人确认后将自动发放至您的猫眼账户",7:"请稍后再来哦~",10:""},{1:"",2:"下次早点来呀~",3:"观影红包已发放至报名账户，快去看电影吧",4:"下次早点来哦~",5:"下次早点来哦~",6:"我们将尽快审核，结果将通过微信订阅消息通知~",7:"请稍后再来哦~",10:""},{1:"",2:"下次备注更多信息，方便邀请人确认",3:"观影红包已发放至您的猫眼账户",4:"下次早点来哦~",5:"下次早点来哦~",6:"邀请人确认后将自动发放至您的猫眼账户",7:"请稍后再来哦~",10:""}],REPORT_STATUS:{DIRECT:{0:2,4:2,2:3,1:4},CONFIRM:{1:0,6:1,3:2,5:3,4:4}},CAT_IMG:"//obj.pipi.cn/festatic/common/image/956175abfc32bb405f738a9331d6968f.png",COMMON_BG:"//obj.pipi.cn/festatic/common/image/1cd4df9befa1722681c07ce87a9a1051.png",MOVIE_BG:"//p0.meituan.net/scarlett/910d69a48c7d109df7fb8ea979ece57a4887.png",SUCCESS_TAG:"//p1.meituan.net/scarlett/7c79568aae2441e2ea64dbe7e09f735d26326.png",CONFIRMING_TAG:"//p0.meituan.net/scarlett/9836919002d16b8895f2df3e55b50ca818489.png",FAIL_TAG:"//p0.meituan.net/scarlett/fa99e1c9bedbdad7720088ce1627e55e21728.png",ARROW_IMG:"//p0.meituan.net/scarlett/18cb0b073b3ce26cf48bde7b92e96d17976.png",ARROW_RIGHT_WHITE:"//obj.pipi.cn/festatic/common/media/1631156105085-arrow-right-white%401.5x.png",ARROW_RIGHT_RED:"//obj.pipi.cn/festatic/common/image/872ddafd6d4d321d60824e2342561385.png",USE_AREA_TYPES:{ALL:1,CITIES:2,CINEMAS:3},USE_AREA_TYPE_DESC:{1:"全国可用",2:"指定城市可用",3:"指定影院可用"},themeType:{movie:1,spring_festival:2},NICKNAME_DEFAULT_STYLE:"background-image: linear-gradient(180deg, #ffffff 0%, #ffdba8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;"}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/constant/_coupon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/constant/_image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={defaultAvatarUrl:"https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png",mottledBgImage:"https://p0.pipi.cn/rock/prod/common/image/9e51b797a09a4ca5f71be60d8f112257.png?imageMogr2/thumbnail/2500x2500%3E",catBgImage:"https://p0.pipi.cn/rock/prod/common/image/0bdcb0754cd2876887a5b1f335b9a9c6.png?imageMogr2/thumbnail/2500x2500%3E",themeCatBgImage:"https://p0.pipi.cn/rock/prod/common/image/7aa922d441fed76c2f1f1873d710185d.png?imageMogr2/thumbnail/2500x2500%3E",avatarBorderImage:"https://p0.pipi.cn/rock/prod/common/image/11ab47b8cbfd774c41416d2c09e3096a.png?imageMogr2/thumbnail/2500x2500%3E",payFailIcon:"//obj.pipi.cn/festatic/common/image/8b427e9bb592f3a91a9b0bb25c6e8d4d.png",noThingIcon:"//obj.pipi.cn/festatic/common/image/a2406d2b68abc138d116e0cfab4eefe4.png",rightArrowYellow:"//obj.pipi.cn/festatic/common/image/8f0f69baf993b59d26c4599533cae6eb.png",rightArrowRed:"//obj.pipi.cn/festatic/common/image/a8d6e0fca2fcb10ddb3cbbc644316819.png",rightArrowBlackNew:"//obj.pipi.cn/festatic/common/image/ae9cc1e27418b5cc2e8dc5ac0ffef020.png",rightArrowDark:"//obj.pipi.cn/festatic/common/image/0d0f5cbc7d93c4e7aca8ee191cb33dab.png",rightArrowBlack:"//obj.pipi.cn/festatic/common/media/1630919609864-arrow-left-black.png",nameUpArrow:"https://p0.pipi.cn/rock/prod/common/image/9f6a00b7a1e54b2e26af78c59369cae0.png?imageMogr2/thumbnail/2500x2500%3E",nameDownArrow:"https://p0.pipi.cn/rock/prod/common/image/4c964c8aef146d4c3a06646f33949f1a.png?imageMogr2/thumbnail/2500x2500%3E",seatUpArrow:"https://p0.pipi.cn/rock/prod/common/image/2dfe80b42e3d9686761f96917f5206e8.png?imageMogr2/thumbnail/2500x2500%3E",seatDownArrow:"https://p0.pipi.cn/rock/prod/common/image/cbf9cfc93936c80d19619fb5681f06ca.png?imageMogr2/thumbnail/2500x2500%3E",downArrowRed:"//obj.pipi.cn/festatic/common/image/0d770741246fa82bb37ac4754aaa5929.png",rightArrowGrey:"//obj.pipi.cn/festatic/common/media/1631154980973-arrow-right-grey%20%401x.png",rightArrowBrown:"//obj.pipi.cn/festatic/common/image/687200b7e12d28fe2028da7f16e9e5ce.png",scaleBgImage:"//obj.pipi.cn/festatic/common/image/9c2ee750d5d4f09eb804a6777de3db59.png",closeIcon:"//obj.pipi.cn/festatic/common/media/1629687906324-close.png",checkIcon:"//obj.pipi.cn/festatic/common/media/1629449888491-%E5%8D%95%E9%80%892x.png",searchIcon:"//obj.pipi.cn/festatic/common/media/1629773374793-%E6%90%9C%E7%B4%A2%E6%96%B0.png",copyIcon:"//obj.pipi.cn/festatic/common/image/23ec7eb9cb760e12cf3bf75a1895f966.png",bubbleArrowIcon:"//obj.pipi.cn/festatic/common/image/e274a7201c283a288b9300ef1609deaf.png",editIcon:"//obj.pipi.cn/festatic/common/media/1630312703197-%E5%BD%A2%E7%8A%B6.png",checkedIcon:"//obj.pipi.cn/festatic/common/image/3eeb6547206842f8186c797cd12779d2.png",uncheckedIcon:"//obj.pipi.cn/festatic/common/image/227a0ebf7824fe232de3c0d5b2da278e.png",squareCheckedIcon:"//p0.pipi.cn/rock/prod/common/image/fe3314fb41d8b49d0d1ad9b6889b6ef0.png?imageMogr2/thumbnail/2500x2500%3E",squareUncheckedIcon:"//p0.pipi.cn/rock/prod/common/image/db10434dc5e0fc290d7e749276838b73.png?imageMogr2/thumbnail/2500x2500%3E",startTimeCheckedIcon:"//p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5c8d3e323f67fcf4f38b71b5671133a.png?imageMogr2/thumbnail/28x28%3E",startTimeUnCheckedIcon:"//p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5c8d3e323f675be71ef410feb150c9a.png?imageMogr2/thumbnail/28x28%3E",upArrowIcon:"//obj.pipi.cn/festatic/common/media/1630478589938-arrow-red-up%401x.png",orderStatusIcon:{will_pay:"//obj.pipi.cn/festatic/common/image/c4f262e4ed2a97ac7dacd7360f5c401a.png",success:"//obj.pipi.cn/festatic/common/image/709897a0cc22ad514f170f006c4c46b8.png",closed:"//obj.pipi.cn/festatic/common/image/13bb7836a55f0023c6a3e58f28e13500.png"},orderEntranceIcon:"//obj.pipi.cn/festatic/common/image/838d5d26c3ef3ded750ad5b82e460204.png",homeBgUp:"//obj.pipi.cn/festatic/common/image/2eb8069df26634865d5db362dec1d16d.png",homeBgDown:"//obj.pipi.cn/festatic/common/image/73f3e8f63ddbfa25dfa11e0d35166017.png",editPosterTitle:"//obj.pipi.cn/festatic/common/image/d13d8dabeb1b741c021d66d3577d26f0.png",ticketBgImg:"://obj.pipi.cn/festatic/common/image/2da9e9210618db877efcb7c205554cf6.png",receiveNavBg:"//p0.meituan.net/ingee/bb4a23d9bab65f42ffc7b3df04e05cb4161052.png",dashedDividerImg:"https://p0.meituan.net/ingee/04549e6ab6ddbb9582cf3ca51ad07c701595.png",invoiceIcon:"//obj.pipi.cn/festatic/common/image/090717bb2170e2af3bc430ae32c00993.png",handIcon:"//obj.pipi.cn/festatic/common/media/1656991235380-hand.png",coupon100:"//obj.pipi.cn/festatic/common/media/1656992991731-coupon2.png",coupon50:"//obj.pipi.cn/festatic/common/media/1656992989085-coupon1.png",coupon30:"//obj.pipi.cn/festatic/common/media/1657012820272-coupon30.png",booth:"//p0.meituan.net/ingee/f2af150ecaa23eb8db1410ba3eb428cb128357.png",bubbleTriangle:"//obj.pipi.cn/festatic/common/image/649e892aa6eccd8727733fcc182555c2.png",infoIcon:"//obj.pipi.cn/festatic/common/image/bbe79f1843b1209667c463fc30d3e638.png",exclamationMark:"//obj.pipi.cn/festatic/common/image/48b96ff40f656112feb41b2b97c0a7f6.png",exclamationMarkYellow:"//obj.pipi.cn/festatic/common/image/3db90609de3beb9fb09bdf27fdaf54aa.png",maoyanLogo:"//obj.pipi.cn/festatic/common/image/eed803578219acc025b2f835ceed9f15.png",phoneIcon:"//obj.pipi.cn/festatic/common/image/1bbdad8c2b3eac86e145cbfe85dd77cd.png",phoneIconGrey:"//p0.pipi.cn/rock/prod/common/image/039bf5e169bcf6a824e42ca4865488c7.png?imageMogr2/thumbnail/2500x2500%3E",modalCloseIcon:"//p0.pipi.cn/rock/prod/common/image/b4872da306aca6df09a037fdd9141c64.png?imageMogr2/thumbnail/2500x2500%3E",newIcon:"https://p0.pipi.cn/rock/prod/common/image/c3414936ead05daf0bfce4742a6783ad.png?imageMogr2/thumbnail/2500x2500%3E",editInvitationArrow:"https://p0.pipi.cn/rock/prod/common/image/b5f5cc25b8c6e0fca9ee2164921dec8f.png?imageMogr2/thumbnail/2500x2500%3E",invitationMsgBgImage:"https://p0.pipi.cn/rock/prod/common/image/2885dd0ef7c7f439cbbcb867435e7075.png?imageMogr2/thumbnail/2500x2500%3E",sfInvitationMsgBgImage:"https://p0.pipi.cn/rock/prod/common/image/a7d7123f58c475cda0492ed919e8dbd3.png?imageMogr2/thumbnail/2500x2500%3E",sfBgImage:"https://p0.pipi.cn/rock/prod/common/image/8a09575b77fc5a633f5eaeecbcb45e7b.png?imageMogr2/thumbnail/2500x2500%3E",sfBasicUpBgImage:"https://p0.pipi.cn/rock/prod/common/image/e33a8040f0505a3587f1ef2ef87282e2.png?imageMogr2/thumbnail/2500x2500%3E",sfBasicCenterBgImage:"https://p0.pipi.cn/rock/prod/common/image/de2b8a439bef4cff227811724d15d0cb.png?imageMogr2/thumbnail/2500x2500%3E",sfBasicDownBgImage:"https://p0.pipi.cn/rock/prod/common/image/f794268e9a577da9ad8f7894391163ea.png?imageMogr2/thumbnail/2500x2500%3E",sfCoupletsHorizontal:"https://p0.pipi.cn/rock/prod/common/image/0126dbedfb6965d1f9e95d5da4d638a4.png?imageMogr2/thumbnail/2500x2500%3E",sfCoupletsLeft:"https://p0.pipi.cn/rock/prod/common/image/eb4bf8db23a8bd20ef87f5336608109e.png?imageMogr2/thumbnail/2500x2500%3E",sfCoupletsRight:"https://p0.pipi.cn/rock/prod/common/image/e77f283280cb490af123c13df440efc3.png?imageMogr2/thumbnail/2500x2500%3E",sfCornerLeftTop:"https://p0.pipi.cn/rock/prod/common/image/7a017ee3789af8439e10b29887b2d99b.png?imageMogr2/thumbnail/2500x2500%3E",sfCornerRightTop:"https://p0.pipi.cn/rock/prod/common/image/45ae0558ea22704c1075e0260b75305d.png?imageMogr2/thumbnail/2500x2500%3E",sfCornerRightBottom:"https://p0.pipi.cn/rock/prod/common/image/fcf5b26949cb025f557f3fa58bbcbc85.png?imageMogr2/thumbnail/2500x2500%3E",sfCornerLeftBottom:"https://p0.pipi.cn/rock/prod/common/image/9b1af545b16b7022bf3cca52b7d4af54.png?imageMogr2/thumbnail/2500x2500%3E",sfNameUpArrow:"https://p0.pipi.cn/rock/prod/common/image/07516372a198278f4756274ba25c80cf.png?imageMogr2/thumbnail/2500x2500%3E",sfNameDownArrow:"https://p0.pipi.cn/rock/prod/common/image/bcab2c864f4d1401230dbdffa2aa9f7d.png?imageMogr2/thumbnail/2500x2500%3E",sfSeatUpArrow:"https://p0.pipi.cn/rock/prod/common/image/af93ac895bc35d0dc769113edc2a1780.png?imageMogr2/thumbnail/2500x2500%3E",sfSeatDownArrow:"https://p0.pipi.cn/rock/prod/common/image/e0d1ee86517f92081f605002c4530d69.png?imageMogr2/thumbnail/2500x2500%3E"}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/constant/_image.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/xuanfa/constant/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={CUSTOMER_PHONE:"1010-5335",orderStatus:{will_pay:0,success_will_create_coupon:1,success_created_coupon:2,timeout:3,pay_fail:4,close_no_refund:5,close_refund_success:6,close_refund_fail:7,success_create_fail:8,create_fail_refund_fail:9,second_refund_success:10,second_refund_fail:11,first_refunding:12,second_refunding:13,create_refunding:14},orderReceiveType:{receive:1,confirm:2,timeLimit:3,special:4},orderCouponType:{wx:32,platform:33},subType:{cloud_cinema:1,spring_festival:2},invoiceStatus:{will:0,success:1},receiveOptions:[{type:1,title:"普通包场",desc:"无需确认，好友扫码即可领取"},{type:2,title:"定向包场",desc:"好友申请后，可批量确认再发放"},{type:3,title:"满座包场",desc:"百分百计票房，超时未购票自动转赠"}],limitOptions:[{id:1,title:"不限",desc:"全国上映影院均可使用"},{id:2,title:"指定城市",desc:"最多可指定1-10个城市使用"},{id:3,title:"指定影院",desc:"最多可指定1-10个影院使用"}],tabs:[{name:"正在热映",enName:"hot",id:0},{name:"即将上映",enName:"coming",id:1}],defaultMovieVOp:{id:0,name:"通用"},movieVersionTipMap:{0:"通用",1:"IMAX",2:"中国巨幕",3:"CINITY",4:"杜比"},refundStatus:{success:1,fail:3},themeType:{movie:1,spring_festival:2}}}();
},{isPage:false,isComponent:false,currentFile:'pages/xuanfa/constant/_index.js'});$gwx42_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_0 || [];
function gz$gwx42_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'collect-ticket-page'])
Z([3,'status-info-wrap'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'userApplyInfo']],[3,'userApplyStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'userApplyInfo']],[3,'userApplyStatus']],[1,3]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'userApplyInfo']],[3,'userApplyStatus']],[1,0]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']],[1,1]]])
Z([3,'onTapOrderTicket'])
Z([3,'flex-center sub-title-info'])
Z([[2,'==='],[[6],[[7],[3,'userApplyInfo']],[3,'userApplyStatus']],[1,2]])
Z([[7],[3,'isShowApplication']])
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_0=true;
var x=['./pages/xuanfa/celebrity/collect-ticket.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_0_1()
var oJ=e_[x[0]].j
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',1,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',2,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,3,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,4,e,s,gg)){oP.wxVkey=1
}
var xQ=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(eN,xQ)
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,8,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(lK,aL)
}
var fS=_mz(z,'exception',['bindrefresh',9,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,fS)
_ic(x[1],e_,x[0],e,s,r,gg);
lK.wxXCkey=1
oJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/collect-ticket.wxml'] = [$gwx42_XC_0, './pages/xuanfa/celebrity/collect-ticket.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/collect-ticket.wxml'] = $gwx42_XC_0( './pages/xuanfa/celebrity/collect-ticket.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/collect-ticket";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/collect-ticket.js";define("pages/xuanfa/celebrity/collect-ticket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,s){return function o(i,a){try{var r=e[i](a),n=r.value}catch(t){return void s(t)}if(!r.done)return Promise.resolve(n).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(n)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var o in s)Object.prototype.hasOwnProperty.call(s,o)&&(t[o]=s[o])}return t},s=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s]);return e.default=t,e}(require("../../../scripts/utils")),o=require("../_celebrity"),i=require("../constant/_celebrity"),a=require("../../../scripts/shorturl"),r=require("../constant/_image"),n=getApp();n.MoviePage({data:{isShowApplication:!1,remarksInput:"",exception:{type:0},showId:"",activityInfo:{},movieInfo:{},showList:[],userApplyInfo:{},loading:!0},onLoad:function(e){var o=this;return t(regeneratorRuntime.mark((function t(){var i,r,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.c){t.next=11;break}return t.next=3,(0,a.dbShort2long)(e.c);case 3:if(i=t.sent,!(r=i.longurl?s.parseQuery(i.longurl):"")||!r.redirect){t.next=10;break}return c=decodeURIComponent(r.redirect),t.abrupt("return",n.goto({url:c}));case 10:Object.assign(e,r);case 11:o.options=e,o.initData();case 13:case"end":return t.stop()}}),t,o)})))()},initData:function(){var t=this;n.checkLogin({success:function(){t.fetchActivityInfo()}})},setPageBackgroundColor:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"#fff";wx.setBackgroundColor({backgroundColorTop:t})},setPageRelationColor:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";t?(this.setPageBackgroundColor(t),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:t})):(this.setPageBackgroundColor(),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"}))},fetchActivityInfo:function(){var t=this;wx.showLoading({title:"正在加载",mask:!0}),(0,o.getActivityInfo)({activityCode:this.options.activityCode,lat:n.getPropSafely("$location.latitude",n,0),lon:n.getPropSafely("$location.longitude",n,0)}).then((function(o){var i=o||{},a=i.success,c=i.data;if(a){var u=c||{},l=u.activityInfo,S=void 0===l?{}:l,f=u.movieInfo,A=void 0===f?{}:f,p=u.showList,T=void 0===p?[]:p,h=t.getUserStatusDesc(c),P=Array.isArray(T)?T.map((function(e){var o=s.formatDate(e.showTime,"MM月dd日"),i=s.formatDate(e.showTime,"hh:mm")+"-"+s.formatDate(e.showEndTime,"hh:mm");return e.showTimeDesc=o+" "+i,t.getButtonStatusDesc(e,c)})):[];t.stats("pageView","",{status:h.userApplyStatusTitle},"c_movie_da53ki9c");var d="";S&&(d=""+(S.celebrityRoleType||"")+(S.celebrityRole&&S.celebrityRole.split("/")[0]||"")),d=d.length>28?d.slice(0,28)+"...":d,t.setData({activityInfo:e({},S,{movieNameSuffix:d,celebrityAvatar:n.img(S.celebrityAvatar||r.defaultAvatarUrl,120,120)}),movieInfo:e({},A,{imageUrl:n.img(A.imageUrl,58,80)}),showList:P,userApplyInfo:h,exception:{type:0},loading:!1}),t.setPageRelationColor(A.backgroundColor)}else t.setData({exception:{type:2},loading:!1}),t.setPageRelationColor(),t.reportError({message:"影人云包场 - 领票页 - 领票数据接口数据返回false"})})).catch((function(e){t.setData({exception:{type:2},loading:!1}),t.setPageRelationColor(),t.reportError({message:"影人云包场 - 领票页 - 领票数据获取失败",err:e})})).finally((function(){wx.hideLoading()}))},getUserStatusDesc:function(t){var e=t||{},s=e.userApplyStatus,o=e.activityInfo,a=e.applyId,r=(o||{}).activityStatus,n="",c="";switch(s){case i.APPLY_STATUS.NOAPPLY:r!==i.ACTIVITY_STATUS.ONGOING?(n=i.ACTIVITY_STATUS_TITLES_MAP[r].title,c=i.ACTIVITY_STATUS_TITLES_MAP[r].desc):(n=i.APPLY_STATUS_TITLES_MAP[s].title,c=i.APPLY_STATUS_TITLES_MAP[s].desc);break;case i.APPLY_STATUS.HASAPPLIED:case i.APPLY_STATUS.ISSUED:case i.APPLY_STATUS.IGNORE:n=i.APPLY_STATUS_TITLES_MAP[s].title,c=i.APPLY_STATUS_TITLES_MAP[s].desc}return{applyId:a,userApplyStatus:s,userApplyStatusTitle:n,userApplyStatusDesc:c,userApplyClassName:s===i.APPLY_STATUS.HASAPPLIED||s===i.APPLY_STATUS.ISSUED||s===i.APPLY_STATUS.NOAPPLY&&r===i.ACTIVITY_STATUS.ONGOING?"red-status":""}},getButtonStatusDesc:function(t,e){var s=e||{},o=s.userApplyStatus,a=s.applyShowId;if(t.buttonDesc="报名领票",t.buttonIsClick=!1,t.showStatus===i.SHOW_STATUS.END)switch(o){case i.APPLY_STATUS.NOAPPLY:t.buttonDesc="已结束",t.buttonIsClick=!1;break;case i.APPLY_STATUS.HASAPPLIED:case i.APPLY_STATUS.IGNORE:a===t.showId?t.buttonDesc="已报名":t.buttonDesc="已结束",t.buttonIsClick=!1;break;case i.APPLY_STATUS.ISSUED:a===t.showId?t.buttonDesc="已领票":t.buttonDesc="已结束",t.buttonIsClick=!1}else if(t.sendStatus===i.SEND_STATUS.END)switch(o){case i.APPLY_STATUS.NOAPPLY:t.buttonDesc="已领完",t.buttonIsClick=!1;break;case i.APPLY_STATUS.HASAPPLIED:case i.APPLY_STATUS.IGNORE:a===t.showId?t.buttonDesc="已报名":t.buttonDesc="已领完",t.buttonIsClick=!1;break;case i.APPLY_STATUS.ISSUED:a===t.showId?t.buttonDesc="已领票":t.buttonDesc="已领完",t.buttonIsClick=!1}else switch(o){case i.APPLY_STATUS.NOAPPLY:t.buttonDesc="报名领票",t.buttonIsClick=!0;break;case i.APPLY_STATUS.HASAPPLIED:case i.APPLY_STATUS.IGNORE:a===t.showId?t.buttonDesc="已报名":t.buttonDesc="报名领票",t.buttonIsClick=!1;break;case i.APPLY_STATUS.ISSUED:a===t.showId?t.buttonDesc="已领票":t.buttonDesc="报名领票",t.buttonIsClick=!1}return t},onTapCinema:function(t){var e="/pages/cinemasub/cinema?cinemaId="+t.currentTarget.dataset.id;wx.navigateTo({url:e})},onTapMovie:function(){var t="/pages/movie/movie?movieId="+this.data.movieInfo.movieId;wx.navigateTo({url:t})},onTapOrderTicket:function(){var t=this.data.userApplyInfo||{},e=t.applyId;if(t.userApplyStatus===i.APPLY_STATUS.ISSUED){this.stats("b_movie_9cp4v4os_mc");var s="/pages/xuanfa/celebrity/order-ticket?id="+e;wx.navigateTo({url:s})}},showApplication:function(t){var e=this,s=t.currentTarget.dataset,o=s.id;s.click&&(this.stats("b_movie_bcsezbmz_mc"),this.setData({isShowApplication:!0,showId:o,remarksInput:""},(function(){e.stats("view","b_movie_kyme9284_mv")})))},closeApplication:function(){this.setData({isShowApplication:!1,remarksInput:"",showId:""})},onRemarksInput:function(t){this.setData({remarksInput:t.detail.value})},byteLength:function(t){var e=0;if(t.length<=0)return e;for(var s=0;s<t.length;s++)e+=t.charCodeAt(s)>255?2:1;return e},submitApply:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],s=this.data,i=s.remarksInput,a=s.showId,r=s.activityInfo,c=r||{},u=c.activityCode,l=this.byteLength(i);if(!0!==e){if(l<=0)return void this.toast("请填写信息");if(l>20)return void this.toast("备注内容不能超过10个字")}else i="";this.requesting||(this.requesting=!0,this.subscribeMessage(),n.checkLogin({success:function(){(0,o.register)({activityCode:u,showId:a,message:i}).then((function(e){var s=e||{},o=s.success,i=s.errMsg;o?t.setData({isShowApplication:!1},(function(){t.requesting=!1,t.toast("报名成功!"),t.fetchActivityInfo()})):(t.toast(i||"报名失败!"),t.requesting=!1)})).catch((function(e){t.requesting=!1,t.toast("报名失败，请稍后重试~"),t.reportError({message:"影人云包场 - 报名申请 - 报名请求失败",err:e})}))}}))},subscribeMessage:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"xuanfa_chartered",scene:"operational",biz:"other",isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(t){return t}));case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:"always"!==(s=t.t0).type||s.allAccept||e.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1);case 7:case"end":return t.stop()}}),t,e)})))()},submitEmpty:function(){var t=this;this.subscribeMessage(),this.setData({remarksInput:""},(function(){t.submitApply(!0)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/collect-ticket.js'});require("pages/xuanfa/celebrity/collect-ticket.js");$gwx42_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_1 || [];
function gz$gwx42_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetchData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'edit-celebrity-poster-container'])
Z([a,[3,'background: '],[[2,'?:'],[[2,'=='],[[7],[3,'selectedThemeType']],[1,'celebrity']],[[7],[3,'celebrityBgColor']],[[7],[3,'backgroundColor']]]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'selectedThemeType']],[1,'mystery-box']],[[7],[3,'celebrityImageUrl']]])
Z([[2,'=='],[[7],[3,'selectedThemeType']],[1,'movie']])
Z([3,'seat-wrapper'])
Z([a,[3,'background-image: '],[[7],[3,'seatBgColor']]])
Z([3,'showEdit'])
Z([3,'greetings-wrapper'])
Z([[7],[3,'isShowGreetingsBubble']])
Z([[7],[3,'bookingTypeList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'cinemaName']])
Z([[2,'=='],[[7],[3,'selectedThemeType']],[1,'celebrity']])
Z([3,'default-theme celebrity-theme'])
Z([[7],[3,'celebrityEnName']])
Z(z[8])
Z([a,z[5][1],[[7],[3,'celebritySeatBgColor']]])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[2,'=='],[[7],[3,'selectedThemeType']],[1,'mystery-box']])
Z([3,'content-container'])
Z([[7],[3,'movieName']])
Z(z[8])
Z([a,z[9][1],z[9][2]])
Z(z[10])
Z(z[11])
Z(z[12])
Z([3,'poster-wrapper'])
Z([[7],[3,'isShowPosterBlur']])
Z([[7],[3,'isShowBubble']])
Z([[7],[3,'celebrityName']])
Z([[2,'!'],[[7],[3,'orderId']]])
Z([[7],[3,'isEdit']])
Z(z[40])
Z([3,'cancelPoster'])
Z([3,'confirmSelected'])
Z([3,'selectedPoster'])
Z([[7],[3,'isShowPoster']])
Z([[7],[3,'posterList']])
Z([[7],[3,'posterInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_1=true;
var x=['./pages/xuanfa/celebrity/edit-poster.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_1_1()
var hU=e_[x[0]].j
var oV=_mz(z,'exception',['bind:refresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,oV)
var cW=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,6,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,7,e,s,gg)){lY.wxVkey=1
var x5=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var o6=_mz(z,'view',['catch:tap',10,'class',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,12,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(x5,o6)
var c8=_v()
_(x5,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
if(_oz(z,15,cAB,o0,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
return oBB
}
c8.wxXCkey=2
_2z(z,13,h9,e,s,gg,c8,'item','index','index')
_(lY,x5)
}
var aZ=_v()
_(cW,aZ)
if(_oz(z,16,e,s,gg)){aZ.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',17,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,18,e,s,gg)){eFB.wxVkey=1
}
var bGB=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var oHB=_mz(z,'view',['catch:tap',21,'class',1],[],e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,23,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(bGB,oHB)
var oJB=_v()
_(bGB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
if(_oz(z,26,hMB,cLB,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
return oNB
}
oJB.wxXCkey=2
_2z(z,24,fKB,e,s,gg,oJB,'item','index','index')
_(tEB,bGB)
eFB.wxXCkey=1
_(aZ,tEB)
}
var t1=_v()
_(cW,t1)
if(_oz(z,27,e,s,gg)){t1.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',28,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,29,e,s,gg)){aRB.wxVkey=1
}
var tSB=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var eTB=_mz(z,'view',['catch:tap',32,'class',1],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,34,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(tSB,eTB)
var oVB=_n('view')
_rz(z,oVB,'class',35,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,36,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,37,e,s,gg)){oXB.wxVkey=1
}
xWB.wxXCkey=1
oXB.wxXCkey=1
_(tSB,oVB)
_(lQB,tSB)
aRB.wxXCkey=1
_(t1,lQB)
}
var e2=_v()
_(cW,e2)
if(_oz(z,38,e,s,gg)){e2.wxVkey=1
var fYB=_v()
_(e2,fYB)
if(_oz(z,39,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
var b3=_v()
_(cW,b3)
if(_oz(z,40,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(cW,o4)
if(_oz(z,41,e,s,gg)){o4.wxVkey=1
}
var cZB=_mz(z,'selected-poster',['bind:closeDialog',42,'bind:confirmSelected',1,'bind:selectedItem',2,'isShow',3,'posters',4,'selectedPoster',5],[],e,s,gg)
_(cW,cZB)
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(r,cW)
_ic(x[1],e_,x[0],e,s,r,gg);
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/edit-poster.wxml'] = [$gwx42_XC_1, './pages/xuanfa/celebrity/edit-poster.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/edit-poster.wxml'] = $gwx42_XC_1( './pages/xuanfa/celebrity/edit-poster.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/edit-poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/edit-poster.js";define("pages/xuanfa/celebrity/edit-poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(n,a){try{var o=t[n](a),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},i=require("../_celebrity"),n=require("../_cloud-cinema"),a=require("../constant/_image"),o=require("../../../scripts/utils"),s=require("../_utils"),c=require("../constant/_celebrity"),u=getApp();u.MoviePage({val_cid:"c_movie_muypb7e2",data:{nameUpArrow:a.nameUpArrow,nameDownArrow:a.nameDownArrow,themes:[{title:"影片版",type:"movie"},{title:"影人版",type:"celebrity"}],themesAnimation:"",selectedThemeType:"",backgroundColor:"",isEdit:!1,userName:"",greetings:"",keyboardHeight:15,selectedShareInfo:{},isShowGreetingsBubble:!1,isShowPoster:!1,posterInfo:{},posterList:[],isShowPosterBlur:!1,selectedPosterInfo:{},exception:{type:0}},onLoad:function(e){var i=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i.options=e,i.getOpenerEventChannel().on("initCelebrityInfo",(function(e){for(var t=e||{},n=t.selectedThemeType,a=t.selectedBookingType,o=t.selectedBookingNum,s=t.selectedBookingTicket,u=t.nickName,h=t.greetings,g=[],l=0;l<o;l++)g.push({shareImageUrl:a.shareImageUrl});var m=n;a.dealType===c.DEAL_TYPE_MAP.mysteryBox?m="mystery-box":"mystery-box"===n&&a.dealType!==c.DEAL_TYPE_MAP.mysteryBox&&(m="movie"),m||(m="movie");var f={userName:u};h&&(f.greetings=h),i.setData(r({selectedThemeType:m,bookingTypeList:g,bookingNum:o,bookingTicket:s,bookingTypeImg:a.shareImageUrl},f),(function(){i.initThemeBgDom(),i.themeAnimation()}))})),i.setKeyboardHeight=(0,o.debounce)(i.setKeyboardHeight.bind(i),200),i.listenKeyboardHeight(),i.fetchData();case 6:case"end":return t.stop()}}),t,i)})))()},fetchData:function(){var e=this.options,t=e.orderId,r=e.movieId;t?this.fetchOrderInfo():(this.fetchPostersByMovieId(r),this.fetchUserShareInfo())},fetchPostersByMovieId:function(e){var t=this;(0,n.postersByMovieId)(e).then((function(e){var r=[],i=2*u.$systemInfo.screenWidth-100,n=1.6*i;e&&(r=e.map((function(e,t){return e.posterBig=u.img(e.imageUrl,{w:i,h:n,c:0}),e.posterSmall=u.img(e.imageUrl,{w:130,h:183,c:0}),e.index=t,e}))),t.setData({posterList:r},(function(){t.formatPosterInfo()}))})).catch((function(e){t.reportError({message:"影人云包场 - 分享卡设置 - 获取海报列表失败",err:e})}))},fetchUserShareInfo:function(){var e=this,t=this.options,r=t.movieId,n=t.celebrityId;(0,i.getUserShareSettingInfo)(r,n).then((function(t){var r=t||{},i=r.success,n=r.data;if(i){var a=e.data,o=a.userName,s=a.greetings,c=n||{},u=c.celebrityName,h=c.movieName;e.formatUserInfo({userName:o,greetings:s,celebrityName:u,movieName:h}),e.formatShareInfo(n)}else e.setInitStatus(err)})).catch((function(t){e.setInitStatus(t),e.reportError({message:"影人云包场 - 分享卡设置 - 获取用户分享卡信息失败",err:t})}))},fetchOrderInfo:function(){var e=this,t=this.options.orderId;(0,i.shareInfo)(t).then((function(i){var n=i||{},a=n.success,o=n.data;if(a){var s=o||{},c=s.nickName,u=s.greetings,h=s.celebrityName,g=s.posterUrl,l=s.movieId,m=s.showList,f=s.realTotalShowNum,d=s.ticketIssueTotalCount,v=s.movieName,b=r({},o,{sharePosterUrl:g});e.setData({orderId:t,bookingTypeList:m,bookingNum:f,bookingTicket:d}),e.formatUserInfo({userName:c,greetings:u,celebrityName:h,movieName:v}),e.formatShareInfo(b),e.fetchPostersByMovieId(l)}else e.setInitStatus(err)})).catch((function(t){e.setInitStatus(t),e.reportError({message:"影人云包场 - 分享卡设置 - 获取订单分享卡信息失败",err:t})}))},formatUserInfo:function(e){var t=e.userName,i=e.greetings,n=e.celebrityName,a=e.movieName,o=i;i||(o="祝"+n+"电影《"+a+"》票房大卖").length>20&&((o="祝"+n+"电影票房大卖").length>20&&(o="祝电影票房大卖"));var c={userName:t,greetings:o},u=o.length,h=u<10?10-u:u-10,g=u<10?""+(10*h-156):"-"+(156+10*h);this.setData(r({},c,{selectedShareInfo:c,greetingsBubbleOffsetLeft:g,isEmojiName:(0,s.testEmoji)(t),isEmojiGreeting:(0,s.testEmoji)(o)}))},formatShareInfo:function(e){var t=this,i=e||{},n=i.activityId,a=i.celebrityAvatar,o=i.celebrityImage,s=i.celebrityImageColor,h=i.celebrityRole,g=i.englishName,l=i.celebrityName,m=i.roleModifier,f=i.movieImageColor,d=i.shareType,v=i.movieName,b=i.posterUrl,p=i.sharePosterUrl,y=this.options.celebrityMoviePosterUrl,I=u.$systemInfo.screenWidth;this.formatBgColorAndAvatar({movieImageColor:f,celebrityColor:s,celebrityAvatar:a,celebrityImage:o});var T="",x="";b&&(T=u.img(b,{w:2*I,e:0,c:0})),n?x=p:y?x=y:b&&(x=b);var w=2*I-100,k=1.6*w,S={imageId:0,imageUrl:x,imageWidth:w,imageHeight:k,posterBig:u.img(x,{w:w,h:k,c:0}),posterSmall:u.img(x,{w:130,h:183,c:0}),backgroundColor:f,index:0};this.formatPosterInfo(S);var N={};d&&(N.selectedThemeType=c.ORDER_SHARE_TYPE_MAP[d]),this.setData(r({},N,{celebrityName:l,movieName:v,posterUrl:T,celebrityRole:h,roleModifier:m,celebrityEnName:g,activityId:n,exception:{type:0}}),(function(){t.initThemeBgDom(),t.themeAnimation(),t.showBubbleTimer()}))},formatBgColorAndAvatar:function(e){var t,r,i=u.$systemInfo.screenWidth,n=e||{},s=n.movieImageColor,c=n.celebrityColor,h=n.celebrityAvatar,g=n.celebrityImage,l=void 0,m=void 0,f=void 0,d=void 0,v=void 0,b=void 0,p=void 0,y=void 0,I=void 0;s&&(l="linear-gradient(180deg, "+(0,o.hexToRgba)(s,0)+" 0%, "+s+" 100%)",m=(0,o.hexToRgba)(s,.5),f="linear-gradient(180deg, "+(0,o.darkenHexColor)(s,10,1)+" 0%, "+s+" 100%);",d="linear-gradient(180deg, "+(0,o.darkenHexColor)(s,25,1)+" 0%, "+s+" 100%);",v="linear-gradient(180deg, "+(0,o.hexToRgba)(s,.5)+" 0%, "+s+" 50%);"),c&&(b="linear-gradient(180deg, "+(0,o.hexToRgba)(c,0)+" 0%, "+(0,o.hexToRgba)(c,.7)+" 90%)",p="linear-gradient(180deg, "+(0,o.hexToRgba)(c,0)+" 0%, "+c+" 95%)",y="linear-gradient(180deg, rgba(0,0,0,0.1) 0%, "+c+" 70%)",I="linear-gradient(180deg, "+(0,o.darkenHexColor)(c,10,1)+" 0%, "+c+" 100%);"),t=u.img(h||a.defaultAvatarUrl,130,130),r=g?u.img(g,{w:2*i,e:0,c:0}):"",this.setData({backgroundColor:s,celebrityBgColor:c,movieBgGradientColor:l,movieBgMaskColor:m,mysteryBoxBgGradientColor:v,seatBgColor:f,seatBorderColor:d,celebrityBgGradientColor:b,celebrityBgMaskColor:p,celebritySeatBorderColor:I,celebritySeatBgColor:y,celebrityAvatarUrl:t,celebrityImageUrl:r})},formatPosterInfo:function(e){e||(e=this.data.posterInfo);var t=this.data.posterList;if(t&&t.length>0){var r=t.find((function(t){return e.imageUrl===t.imageUrl}));r&&(e=r)}this.refreshPosterInfo(e,!0)},initThemeBgDom:function(){var e=this;wx.createSelectorQuery().select(".theme-wrapper").boundingClientRect((function(t){if(t){var r=t.left;e.themeWrapperLeft=r||0}})).exec()},themeAnimation:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:200;wx.createSelectorQuery().select(".activity").boundingClientRect((function(r){if(r){var i=r.left,n=r.width,a=i-(e.themeWrapperLeft||0),o=wx.createAnimation({duration:t,timingFunction:"ease",delay:0});o.width(n),o.translateX(a),o.step(),e.setData({themesAnimation:o.export()})}})).exec()},refreshPosterInfo:function(e,t){var i=this;e||(e=this.data.posterInfo);var n=e.imageUrl,a=function(n,a){var o,s=i.data.invitationMsg,c=!1,h=10,g=u.$systemInfo.screenWidth-70,l=g*(o=s?1.5:1.6),m=g,f=m*o;if(n&&a){var d=n/a;(f=(m=g)*d)>l&&(m=(f=l)/d,c=!0,h=0)}f=Math.round(f),m=Math.round(m);var v=r({},e,{imageHeight:f,imageWidth:m,posterBig:u.img(e.imageUrl,{w:m,h:f,c:0}),posterBorderRadius:h}),b={posterInfo:v,isShowPosterBlur:c};t&&(b.selectedPosterInfo=v),i.setData(b)};u.wx2promiseify(wx.getImageInfo,{src:n}).then((function(e){a(e.height,e.width)})).catch((function(e){a(),i.reportError({message:"影人云包场 - 分享卡设置 - 获取海报信息失败",err:e})}))},showBubbleTimer:function(){var e=this,t=u.get("celebrityGreetingsBubbleNum")||0;t||(this.setData({isShowGreetingsBubble:!0}),u.set("celebrityGreetingsBubbleNum",t+1),this.bubbleTimer=setTimeout((function(){e.setData({isShowGreetingsBubble:!1}),clearTimeout(e.bubbleTimer)}),3e3))},selectedTheme:function(e){var t=this,r=e.currentTarget.dataset.type;this.setData({selectedThemeType:r},(function(){t.themeAnimation()}))},showPoster:function(){var e=this.data.isEdit;this.setData({isShowPoster:!0}),e&&this.cancelEdit()},cancelPoster:function(){var e=(this.data||{}).selectedPosterInfo;this.setData({isShowPoster:!1}),this.refreshPosterInfo(e)},confirmSelected:function(){var e=this,t=(this.data||{}).posterInfo;this.setData({isShowPoster:!1,selectedPosterInfo:t},(function(){e.refreshPosterInfo()}))},selectedPoster:function(e){var t=this,r=e.detail.item,i=this.data.posterInfo;r.backgroundColor?this.refreshPosterInfo(r):(0,n.bgColorByPoster)(r.imageUrl).then((function(e){r.backgroundColor=e||i.backgroundColor,t.refreshPosterInfo(r)})).catch((function(e){t.reportError({message:"影人云包场 - 分享卡设置 - 获取海报背景色失败",err:e})}))},showEdit:function(){this.setData({isEdit:!0},(function(){wx.pageScrollTo({scrollTop:200})}))},closeEdit:function(){this.setData({isEdit:!1},(function(){wx.pageScrollTo({scrollTop:0})}))},cancelEdit:function(){var e=(this.data||{}).selectedShareInfo;this.setData(r({},e)),this.closeEdit()},confirmEdit:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data||{},i=r.userName,(n=r.greetings)&&0!==e.byteLength(n)){t.next=6;break}return e.toast("请输入祝福语"),t.abrupt("return");case 6:if(!(e.byteLength(n)>40)){t.next=9;break}return e.toast("祝福语不超过20个字"),t.abrupt("return");case 9:if(i&&0!==e.byteLength(i)){t.next=14;break}return e.toast("请输入送出人昵称"),t.abrupt("return");case 14:if(!(e.byteLength(i)>16)){t.next=17;break}return e.toast("送出人昵称不超过8个字"),t.abrupt("return");case 17:return t.next=19,e.fetchWordsScreen("greetings",n);case 19:if(!t.sent){t.next=22;break}return t.abrupt("return");case 22:return t.next=24,e.fetchWordsScreen("userName",i);case 24:if(!t.sent){t.next=27;break}return t.abrupt("return");case 27:e.setData({userName:i,greetings:n}),e.closeEdit();case 29:case"end":return t.stop()}}),t,e)})))()},byteLength:function(e){var t=0;if(e.length<=0)return t;for(var r=0;r<e.length;r++)t+=e.charCodeAt(r)>255?2:1;return t},bindBlur:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var i,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.detail.value,n=e.target.dataset.type,i){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,r.fetchWordsScreen(n,i);case 6:if(!t.sent){t.next=9;break}return t.abrupt("return");case 9:case"end":return t.stop()}}),t,r)})))()},inputChange:function(t){var r=t.detail.value,i=t.target.dataset.type,n=this.data,a=n.userName,o=n.greetings,c=r,u="",h=!1;if("greetings"===i&&(u="isEmojiInvitation",this.byteLength(o)<this.byteLength(r)&&this.byteLength(r)>40&&(this.toast("祝福语不超过20个字"),h=!0,c=o)),"userName"===i&&(u="isEmojiName",this.byteLength(a)<this.byteLength(r)&&this.byteLength(r)>16&&(this.toast("送出人昵称不超过8个字"),h=!0,c=a)),h)this.setData(e({},i,c));else{var g,l=(0,s.formatWriteText)(r);l=l&&l.length>0?r:"",this.setData((e(g={},u,(0,s.testEmoji)(r)),e(g,i,l),g))}},fetchWordsScreen:function(e,r){var i=this;return t(regeneratorRuntime.mark((function t(){var a,o,s,c,u,h,g,l;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=i.options.movieId,o=void 0,"userName"===e?o=1:"greetings"===e&&(o=2),t.next=5,(0,n.wordsScreen)(r,a,o).catch();case 5:if(t.t0=t.sent,t.t0){t.next=8;break}t.t0={};case 8:if(s=t.t0,u=(c=s||{}).success,h=c.errMsg,g=c.data,l="","userName"===e?l="昵称含有敏感词，请重新填写":"greetings"===e&&(l="祝福语含有敏感词，请重新填写"),u){t.next=15;break}return i.toast(h||l),t.abrupt("return",!0);case 15:if(!g||!g.illegal){t.next=18;break}return i.toast(h||l),t.abrupt("return",!0);case 18:return t.abrupt("return",!1);case 19:case"end":return t.stop()}}),t,i)})))()},listenKeyboardHeight:function(){var e=this;wx.onKeyboardHeightChange((function(t){e.setKeyboardHeight(t.height)}))},setKeyboardHeight:function(e){e>0&&wx.pageScrollTo({scrollTop:200}),this.setData({keyboardHeight:e})},confirm:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,a,o,s,u,h;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,i=r.userName,n=r.greetings,a=r.activityId,o=r.selectedThemeType,s=r.posterInfo,u=e.options.orderId,e.saveTimer&&(clearTimeout(e.saveTimer),e.saveTimer=null),e.saveTimer=setTimeout((function(){e.saving=!1}),1e3),!e.saving){t.next=6;break}return t.abrupt("return");case 6:return e.saving=!0,t.next=9,e.fetchWordsScreen("greetings",n);case 9:if(!t.sent){t.next=13;break}return e.saving=!1,t.abrupt("return");case 13:return t.next=15,e.fetchWordsScreen("userName",i);case 15:if(!t.sent){t.next=19;break}return e.saving=!1,t.abrupt("return");case 19:h={nickName:i,greetings:n},u&&(h.activityId=a,h.shareType=c.ORDER_SHARE_TYPE[o],h.posterUrl=s.imageUrl),e.saveInfo(h);case 22:case"end":return t.stop()}}),t,e)})))()},saveInfo:function(e){var t=this,r=this.data,n=r.userName,a=r.greetings,o=r.activityId,s=r.selectedThemeType,c=r.posterInfo;(this.options.orderId?(0,i.saveShareCard)(e):(0,i.saveUserShareInfo)(e)).then((function(e){t.saving=!1,(e||{}).success&&t.toast("保存成功"),t.getOpenerEventChannel().emit("updateUserInfo",{userName:n,greetings:a,celebrityMoviePosterUrl:c.imageUrl,selectedThemeType:s}),wx.navigateBack()})).catch((function(e){t.saving=!1,t.reportError({message:"影人云包场 - 分享卡设置 - 保存失败",err:e,activityId:o}),t.toast(e.message,"网络请求出错，请稍后重试")}))},setInitStatus:function(e){e&&this.setData({exception:{type:2}})},onUnLoad:function(){wx.offKeyboardHeightChange((function(){}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/edit-poster.js'});require("pages/xuanfa/celebrity/edit-poster.js");$gwx42_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_2 || [];
function gz$gwx42_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'pageClick'])
Z([3,'page-container'])
Z([[6],[[7],[3,'orderDetail']],[3,'showPayButton']])
Z([[6],[[7],[3,'orderDetail']],[3,'refundTipsDesc']])
Z([[6],[[7],[3,'orderDetail']],[3,'showCoupon']])
Z([3,'gotoJumpUrl'])
Z([3,'coupon-info-card'])
Z([3,'b_movie_tsx8qj4c_mc'])
Z([[6],[[6],[[7],[3,'orderDetail']],[3,'coupon']],[3,'receiveEndTime']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'orderDetail']],[3,'orderDetailList']])
Z(z[10])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'clickFunc']],[1,'emptyClick']])
Z([3,'detail-item-info'])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([a,[3,'border-bottom: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasBottomBorder']],[1,'1rpx solid #EEEEEE'],[1,'']],[3,'; margin-bottom: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasBottomBorder']],[1,15],[1,0]],[3,'px; padding-bottom: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasBottomBorder']],[1,15],[1,10]],[3,'px']])
Z([3,'detail-item-info-value'])
Z([[6],[[7],[3,'item']],[3,'extra']])
Z([[6],[[7],[3,'item']],[3,'clickFunc']])
Z(z[3])
Z([[6],[[7],[3,'orderDetail']],[3,'showShareButton']])
Z([3,'fetchOrderDetail'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[25])
Z([3,'ticketDialog'])
Z([[7],[3,'showTimeoutDialog']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_2=true;
var x=['./pages/xuanfa/celebrity/order-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_2_1()
var o2B=e_[x[0]].j
var c3B=_v()
_(r,c3B)
if(_oz(z,0,e,s,gg)){c3B.wxVkey=1
var o4B=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,3,e,s,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,4,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(o4B,t7B)
if(_oz(z,5,e,s,gg)){t7B.wxVkey=1
var xAC=_mz(z,'view',['catchtap',6,'class',1,'data-val_bid',2],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,9,e,s,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
_(t7B,xAC)
}
var fCC=_v()
_(o4B,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_mz(z,'view',['catchtap',14,'class',1,'data-key',2,'style',3],[],oFC,hEC,gg)
var aJC=_n('view')
_rz(z,aJC,'class',18,oFC,hEC,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,19,oFC,hEC,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,20,oFC,hEC,gg)){eLC.wxVkey=1
}
tKC.wxXCkey=1
eLC.wxXCkey=1
_(lIC,aJC)
_(cGC,lIC)
return cGC
}
fCC.wxXCkey=2
_2z(z,12,cDC,e,s,gg,fCC,'item','index','index')
var e8B=_v()
_(o4B,e8B)
if(_oz(z,21,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(o4B,b9B)
if(_oz(z,22,e,s,gg)){b9B.wxVkey=1
}
var bMC=_mz(z,'exception',['bindrefresh',23,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(o4B,bMC)
var oNC=_n('ticketDialog')
_rz(z,oNC,'id',27,e,s,gg)
_(o4B,oNC)
var o0B=_v()
_(o4B,o0B)
if(_oz(z,28,e,s,gg)){o0B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
_(c3B,o4B)
}
_ic(x[1],e_,x[0],e,s,r,gg);
c3B.wxXCkey=1
c3B.wxXCkey=3
o2B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-detail.wxml'] = [$gwx42_XC_2, './pages/xuanfa/celebrity/order-detail.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-detail.wxml'] = $gwx42_XC_2( './pages/xuanfa/celebrity/order-detail.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-detail.js";define("pages/xuanfa/celebrity/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(n,a){try{var o=t[n](a),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},i=require("../constant/_image"),n=require("../constant/_index"),a=require("../_utils"),o=require("../_celebrity"),s=require("../../../scripts/utils"),u=require("../constant/_celebrity"),c=getApp();c.MoviePage({data:{rightArrowBlackNew:i.rightArrowBlackNew,orderDetail:{},dialogKey:"",showTimeoutDialog:!1,exception:{type:0},loading:!0},onLoad:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r.options=e;case 1:case"end":return t.stop()}}),t,r)})))()},onShow:function(){this.fetchOrderDetail()},fetchOrderDetail:function(){var e=this;wx.showLoading({title:"正在加载",mask:!0}),(0,o.orderDetailInfo)(this.options.orderId).then((function(t){var r=t||{},i=r.success,n=r.data,a=void 0===n?{}:n;if(i){var o=e.transformData(a),s=e.initInfoList(o);e.stats("pageView","",{status:s.status},"c_movie_visgcgij"),e.setData({orderDetail:s,exception:{type:0},loading:!1},(function(){e.updatePayTime(),e.viewReport()}))}else e.setData({exception:{type:2},loading:!1}),e.reportError({message:"影人云包场 - 订单详情 - 详情数据接口数据返回false"})})).catch((function(t){e.setData({exception:{type:2},loading:!1}),e.reportError({message:"影人云包场 - 订单详情 - 详情数据失败",err:t})})).finally((function(){wx.hideLoading()}))},transformData:function(e){var t=e||{},n=t.activityBaseInfo,a=void 0===n?{}:n,o=t.orderInfo,l=void 0===o?{}:o,T=t.envelopeInfo,d=void 0===T?{}:T;return r({},a,l,d,{celebrityAvatar:c.img(a.celebrityAvatar||i.defaultAvatarUrl,100,100),dealTypeDesc:a.dealType,successTicketDesc:d.realTotalShowNum+"场，共"+(l.status===u.ORDER_STATUS.WAITINGPAY||l.status===u.ORDER_STATUS.BEINGTICKET?d.ticketLockTotalCount:d.ticketIssueTotalCount)+"张票",failTicketDesc:d.refundTicketNum+"张",orderTimeDesc:(0,s.formatDate)(l.orderTime,"yyyy-MM-dd hh:mm:ss"),payTotalAmountDesc:l.payTotalAmount+"元",movieNameSuffix:""+(a.roleModifier||"")+(a.celebrityRole&&a.celebrityRole.split("/")[0]||"")})},getOrderInfoList:function(e){var t=e||{},r=t.refundTotalAmount,i=t.status,n=t.refundStatus,a=t.refundTicketNum;return(i===u.ORDER_STATUS.WAITINGPAY?u.ORDER_DETAIL_WAITING_PAY_LIST:i===u.ORDER_STATUS.PAYSUCCESS&&r>0&&a>0?u.ORDER_DETAIL_FAIL_TICKET_LIST:i===u.ORDER_STATUS.PAYSUCCESS||i===u.ORDER_STATUS.COMPLETED?u.ORDER_DETAIL_SUCCESS_TICKET_LIST:u.ORDER_DETAIL_ALL_FAIL_TICKET_LIST).map((function(t){return t.value=e[t.key],"failTicketDesc"===t.key&&(t.extra=r>0?r+"元"+u.REFUND_STATUS_NAME_MAP[n]:""),t}))},initInfoList:function(e){var t=e||{},i=t.payRemainingTime,o=t.status,c=t.activityEndTime,l=t.ticketApplyCount,T=t.ticketPassedCount,d="",m=!1,f=!1,D=!1,h=void 0,p=!1,S=this.getOrderInfoList(e);return o===u.ORDER_STATUS.WAITINGPAY&&i>0&&(m=!0,d=(0,a.formatCountdownTime)(i)),o!==u.ORDER_STATUS.PAYSUCCESS&&o!==u.ORDER_STATUS.COMPLETED||(D=!0,o===u.ORDER_STATUS.PAYSUCCESS&&(f=!0),h={receiveEndTime:(0,s.formatDate)(c,"yyyy-MM-dd hh:mm:ss"),infoList:[{name:"待审核",num:l||0},{name:"已发放",num:T||0}]}),o!==u.ORDER_STATUS.BEINGREFUND&&o!==u.ORDER_STATUS.REFUNDED&&o!==u.ORDER_STATUS.REFUNDFAIL||(p=u.ALL_REFUND_STATUS_NAME_MAP[o]+"，如有问题请联系客服 "+n.CUSTOMER_PHONE),r({},e,{showPayButton:m,remainTicketText:d,orderDetailList:S,showCoupon:D,coupon:h,showShareButton:f,refundTipsDesc:p})},updatePayTime:function(){var t=this;this.clearTimerInterval();var r=0;this.timer=setInterval((function(){var i,n=t.data.orderDetail||{},o=n.status,s=n.payRemainingTime,c=n.remainTicketText;r=0,o===u.ORDER_STATUS.WAITINGPAY&&(s>0?(s-=1,c=(0,a.formatCountdownTime)(s),r++):t.setData({showTimeoutDialog:!0})),t.setData((e(i={},"orderDetail.payRemainingTime",s),e(i,"orderDetail.remainTicketText",c),i)),r||t.clearTimerInterval()}),1e3)},payOrder:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.orderDetail,n=(i=r||{}).payTotalAmount,a=i.orderId,!e.requesting){t.next=4;break}return t.abrupt("return");case 4:e.requesting=!0,s={orderId:a,payMoney:n},wx.showLoading({title:"支付中",mask:!0}),(0,o.submitSkuPay)(s).then().catch((function(t){e.toast("支付失败，请稍后重试~"),e.reportError({message:"影人云包场 - 订单详情 - 二次支付失败",err:t})})).finally((function(){wx.hideLoading(),e.requesting=!1}));case 8:case"end":return t.stop()}}),t,e)})))()},ticketDialogClick:function(e){var t=e.currentTarget.dataset.key;this.selectComponent("#ticketDialog").showModal(t,this.data.orderDetail)},emptyClick:function(){},callPhone:function(){wx.makePhoneCall({phoneNumber:n.CUSTOMER_PHONE})},backPrePage:function(){this.setData({showTimeoutDialog:!1}),this.updateEvent(),wx.navigateBack()},gotoJumpUrl:function(){var e=this.data.orderDetail;c.goto(e.jumpUrl)},onPullDownRefresh:function(){this.fetchOrderDetail()},clearTimerInterval:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},updateEvent:function(){var e=this.data.orderDetail||{},t=e.status,r=e.payRemainingTime,i=e.orderId,n=this.getOpenerEventChannel();n&&n.emit&&n.emit("waitingPayRefresh",{status:t,payRemainingTime:r,orderId:i})},onHide:function(){this.clearTimerInterval()},onUnload:function(){this.clearTimerInterval(),this.updateEvent()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-detail.js'});require("pages/xuanfa/celebrity/order-detail.js");$gwx42_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_3 || [];
function gz$gwx42_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-list-page'])
Z([[2,'==='],[[7],[3,'activeTab']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'orderList']])
Z(z[2])
Z([[9],[[10],[[7],[3,'item']]],[[8],'phoneIcon',[[7],[3,'phoneIcon']]]])
Z([3,'order-item'])
Z([[2,'==='],[[7],[3,'activeTab']],[1,1]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[2])
Z(z[6])
Z([3,'ticket-item'])
Z([[7],[3,'showNoDataView']])
Z(z[1])
Z(z[7])
Z([3,'gotoOrderDetail'])
Z([3,'order-item-card'])
Z([[7],[3,'orderId']])
Z([[7],[3,'status']])
Z([[7],[3,'couponInfo']])
Z([[7],[3,'showPayButton']])
Z([[7],[3,'showShareButton']])
Z(z[14])
Z([3,'gotoOrderTicket'])
Z([3,'ticket-item-card'])
Z([[7],[3,'id']])
Z([3,'b_movie_pzonjunl_mc'])
Z([[8],'status',[[7],[3,'showStatusDesc']]])
Z([3,'ticket-item-card-content'])
Z([[2,'&&'],[[7],[3,'nickName']],[[7],[3,'celebrityName']]])
Z([[7],[3,'showButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_3=true;
var x=['./pages/xuanfa/celebrity/order-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["order-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_3_1()
var b=x[0]+':order-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/celebrity/order-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',18,'class',1,'data-id',2,'data-status',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,23,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,24,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ticket-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_3_1()
var b=x[0]+':ticket-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/celebrity/order-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',26,'class',1,'data-id',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',31,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,32,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,33,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_3_1()
var oPC=e_[x[0]].j
var fQC=_n('view')
_rz(z,fQC,'class',0,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,1,e,s,gg)){cRC.wxVkey=1
var cUC=_v()
_(cRC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_v()
_(tYC,b1C)
var o2C=_oz(z,7,aXC,lWC,gg)
var x3C=_gd(x[0],o2C,e_,d_)
if(x3C){
var o4C=_1z(z,6,aXC,lWC,gg) || {}
var cur_globalf=gg.f
b1C.wxXCkey=3
x3C(o4C,o4C,b1C,gg)
gg.f=cur_globalf
}
else _w(o2C,x[0],1,568)
return tYC
}
cUC.wxXCkey=2
_2z(z,4,oVC,e,s,gg,cUC,'item','index','index')
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,8,e,s,gg)){hSC.wxVkey=1
var f5C=_v()
_(hSC,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_v()
_(c9C,lAD)
var aBD=_oz(z,14,o8C,h7C,gg)
var tCD=_gd(x[0],aBD,e_,d_)
if(tCD){
var eDD=_1z(z,13,o8C,h7C,gg) || {}
var cur_globalf=gg.f
lAD.wxXCkey=3
tCD(eDD,eDD,lAD,gg)
gg.f=cur_globalf
}
else _w(aBD,x[0],1,789)
return c9C
}
f5C.wxXCkey=2
_2z(z,11,c6C,e,s,gg,f5C,'item','index','index')
}
var oTC=_v()
_(fQC,oTC)
if(_oz(z,15,e,s,gg)){oTC.wxVkey=1
var bED=_v()
_(oTC,bED)
if(_oz(z,16,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
_(r,fQC)
_ic(x[1],e_,x[0],e,s,r,gg);
oPC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-list.wxml'] = [$gwx42_XC_3, './pages/xuanfa/celebrity/order-list.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-list.wxml'] = $gwx42_XC_3( './pages/xuanfa/celebrity/order-list.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-list.js";define("pages/xuanfa/celebrity/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/utils"),e=require("../constant/_image"),a=require("../_utils"),r=require("../_celebrity"),i=require("../constant/_celebrity"),n=getApp(),o=[{name:"我的包场",key:"order",id:0},{name:"我领的票",key:"ticket",id:1}];n.MoviePage({val_cid:"c_movie_kxu0b5l7",data:{phoneIcon:e.phoneIcon,noDataIcon:e.noThingIcon,orderList:[],offset:0,hasMore:!0,timestamp:0,showNoDataView:!1,tabs:o,activeTab:0},onLoad:function(t){this.options=t,this.initOrderdata()},onShow:function(){},initOrderdata:function(){var t=this;this.setData({orderList:[],offset:0,timestamp:0},(function(){t.initList()}))},initList:function(){switch(this.data.activeTab){case 0:this.getOrderList(r.celebrityOrderList);break;case 1:this.getOrderList(r.receiveTicketList)}},toggleTab:function(t){var e=this,a=t.currentTarget.dataset.id;this.clearTimerInterval(),this.setData({activeTab:a,orderList:[],offset:0,timestamp:0,showNoDataView:!1},(function(){e.initList()}))},getOrderList:function(t){var e=this,a=this.data,r=a.offset,i=a.timestamp,n=a.activeTab;wx.showLoading({title:"正在加载",mask:!0}),t(r,10,i).then((function(t){var a=t||{},i=a.success,o=a.data,s=void 0===o?[]:o,u=a.paging,c=void 0===u?{}:u,m=s||[],d=e.data.orderList,T=[];if(!i||!m||0===m.length)return e.setData({showNoDataView:0===r}),void(i||e.reportError({message:"影人云包场 - 订单列表 - 列表数据接口数据返回false"}));Array.isArray(m)&&(0===n&&(T=e.transformCelebrityData(m)),1===n&&(T=e.transformTicketData(m))),0!==r&&(T=d.concat(T)),e.setData({orderList:T,hasMore:c.hasMore||!1,timestamp:c.timestamp||0,offset:r+10},(function(){e.updatePayTime(),e.viewReport()}))})).catch((function(t){e.setData({showNoDataView:0===r}),e.reportError({message:"影人云包场 - 订单列表 - 列表数据获取失败",err:t})})).finally((function(){wx.hideLoading()}))},transformCelebrityData:function(r){return this.canvasContext=wx.createCanvasContext("order-list"),r.map((function(r){var o=r||{},s=o.payTotalAmount,u=o.orderCreateTime,c=o.status,m=o.payRemainingTime,d=o.ticketApplyCount,T=o.ticketPassedCount,f=(o.movieName,o.roleModifier),h=o.celebrityRole,l=""+(f||"")+(h&&h.split("/")[0]||"");return r.integerNum=s&&s.split(".")[0],r.decimalNum=s&&s.split(".")[1]?"."+s.split(".")[1]:"",r.createTime=(0,t.formatDate)(1e3*u,"yyyy-MM-dd hh:mm:ss"),r.celebrityAvatar=n.img(r.celebrityAvatar,130,130)||e.defaultAvatarUrl,r.orderStatusDesc=i.ORDER_STATUS_NAME_MAP[c]||"",r.orderStatusColor=i.ORDER_STATUS_COLOR_MAP[c],r.orderStatusClassName=c===i.ORDER_STATUS.WAITINGPAY?"wait-pay-status":"",r.movieNameSuffix=l,m>0&&c===i.ORDER_STATUS.WAITINGPAY&&(r.showPayButton=!0,r.remainTicketText=(0,a.formatCountdownTime)(m)),c===i.ORDER_STATUS.PAYSUCCESS&&(r.showShareButton=!0,r.couponInfo=[{name:"待审核",num:d||0},{name:"已发放",num:T||0}]),r}))},transformTicketData:function(e){return e.map((function(e){var a=e||{},r=a.movieImage,o=a.showTime,s=a.showStatus,u=a.nickName;return e.movieImage=r?n.img(r,96,126):"",e.showTimeDesc=o?(0,t.formatDate)(o,"yyyy.MM.dd hh:mm"):"",e.showStatusDesc=i.TICKET_COLLECT_STATUS_NAME_MAP[s]||"",e.showButton=s===i.TICKET_COLLECT_STATUS.NOCOMPLETED,e.count=1,e.nickName=u.length>8?u.slice(0,8)+"...":u,e}))},updatePayTime:function(){var t=this,e=this.data.activeTab;if(this.clearTimerInterval(),1!==e){var r=0;this.timer=setInterval((function(e){var n=t.data.orderList;r=0;var o=[];n.forEach((function(e){if(e.status===i.ORDER_STATUS.WAITINGPAY){if(!(e.payRemainingTime>0))return void t.initOrderdata();e.payRemainingTime-=1,e.remainTicketText=(0,a.formatCountdownTime)(e.payRemainingTime),r++}o.push(e)})),t.setData({orderList:o}),r||t.clearTimerInterval()}),1e3)}},onPullDownRefresh:function(){this.initOrderdata()},onReachBottom:function(){this.data.hasMore&&this.initList()},gotoOrderDetail:function(t){var e=t.currentTarget.dataset,r=e.id,n=e.status,o=this;n!==i.ORDER_STATUS.BEINGTICKET?(this.stats("b_movie_mx6irw92_mc",{status:n}),wx.navigateTo({url:"/pages/xuanfa/celebrity/order-detail?orderId="+r,events:{waitingPayRefresh:function(t){var e=t||{},r=e.status,n=e.payRemainingTime,s=e.orderId;if(r===i.ORDER_STATUS.WAITINGPAY&&n<=0)o.initOrderdata();else{var u=(o.data||{}).orderList,c=Array.isArray(u)&&u.map((function(t){return t.orderId===s&&t.status===i.ORDER_STATUS.WAITINGPAY&&n>0?(t.showPayButton=!0,t.payRemainingTime=n,t.remainTicketText=(0,a.formatCountdownTime)(n)):t.status===i.ORDER_STATUS.WAITINGPAY&&t.payRemainingTime>0&&(t.showPayButton=!0,t.remainTicketText=(0,a.formatCountdownTime)(t.payRemainingTime)),t}));o.setData({orderList:c},(function(){o.updatePayTime()}))}}}})):wx.navigateTo({url:"/pages/xuanfa/celebrity/order-result?orderId="+r,events:{orderResultRefresh:function(t){var e=(t||{}).status;e!==i.ISSUE_STATUS.SUCCESS&&e!==i.ISSUE_STATUS.FAIL||o.initOrderdata()}}})},payOrder:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(i,n){try{var o=e[i](n),s=o.value}catch(t){return void a(t)}if(!o.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function a(){var i,n,o,s;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(i=t.currentTarget.dataset,n=i.id,o=i.money,!e.requesting){a.next=3;break}return a.abrupt("return");case 3:e.requesting=!0,s={orderId:n,payMoney:o},wx.showLoading({title:"支付中",mask:!0}),(0,r.submitSkuPay)(s).then().catch((function(t){e.toast("支付失败，请稍后重试~"),e.reportError({message:"影人云包场 - 订单列表 - 二次支付失败",err:t})})).finally((function(){wx.hideLoading(),e.requesting=!1}));case 7:case"end":return a.stop()}}),a,e)})))()},gotoApplyJumpUrl:function(t){var e=t.currentTarget.dataset.url;n.goto(e)},gotoOrderTicket:function(t){var e=t.currentTarget.dataset.id;wx.navigateTo({url:"/pages/xuanfa/celebrity/order-ticket?id="+e})},clearTimerInterval:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},onHide:function(){this.clearTimerInterval()},onUnload:function(){this.clearTimerInterval()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-list.js'});require("pages/xuanfa/celebrity/order-list.js");$gwx42_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_4 || [];
function gz$gwx42_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-page-wrap'])
Z([a,[3,'background-color: '],[[2,'?:'],[[7],[3,'activity']],[[6],[[7],[3,'activity']],[3,'bgColor']],[1,'#fff']]])
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigator']],[3,'backImageColor']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigator']],[3,'backImageColor']]])
Z([[7],[3,'customBack']])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigator']],[3,'navigationBgColor']])
Z([[6],[[7],[3,'navigator']],[3,'navigationText']])
Z([a,[3,'color: '],[[6],[[7],[3,'navigator']],[3,'navigationFontColor']]])
Z([3,'initData'])
Z([3,'网络异常，请稍后重试'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'sessionList']]],[[2,'!'],[[7],[3,'activity']]]],[[6],[[7],[3,'exception']],[3,'type']]])
Z([3,'order-page'])
Z([[7],[3,'activity']])
Z(z[13])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'session'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[7],[3,'activity']],[1,'-136rpx'],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'findShowStatus']],[1,0]],[[2,'==='],[[7],[3,'findShowStatus']],[1,1]]],[[2,'&&'],[[2,'==='],[[7],[3,'findShowStatus']],[1,3]],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,0]]]],[[2,'&&'],[[2,'==='],[[7],[3,'findShowStatus']],[1,3]],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,1]]]],[[2,'&&'],[[2,'==='],[[7],[3,'findShowStatus']],[1,3]],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,2]]]])
Z(z[16])
Z([[7],[3,'sessionList']])
Z([3,'index'])
Z([[7],[3,'session']])
Z([a,[3,'seat '],[[2,'?:'],[[6],[[7],[3,'showSeatList']],[[7],[3,'index']]],[1,'open'],[1,'']]])
Z([3,'rows'])
Z([[6],[[7],[3,'session']],[3,'seatList']])
Z([3,'i'])
Z(z[25])
Z([3,'seat'])
Z([[6],[[7],[3,'rows']],[3,'rowSeatList']])
Z([3,'j'])
Z(z[29])
Z([1,false])
Z(z[21])
Z([3,'row'])
Z([[6],[[6],[[7],[3,'seatList']],[[7],[3,'sessionIndex']]],[3,'rows']])
Z([[2,'!=='],[[6],[[7],[3,'row']],[3,'rowId']],[1,'']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'findShowStatus']],[1,0]],[[2,'==='],[[7],[3,'findShowStatus']],[1,1]]],[[2,'&&'],[[2,'==='],[[7],[3,'findShowStatus']],[1,3]],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,0]],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,1]]],[[2,'==='],[[7],[3,'lockSeatStatus']],[1,2]]]]])
Z([[7],[3,'showModal']])
Z([[9],[[8],'visible',[[7],[3,'showModal']]],[[10],[[7],[3,'modalInfo']]]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_4=true;
var x=['./pages/xuanfa/celebrity/order-page.wxml','../template/_modal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_4_1()
var xGD=e_[x[0]].i
var oHD=e_[x[0]].j
_ai(xGD,x[1],e_,x[0],1,1)
var cJD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hKD=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',2,'customBack',1,'id',2,'navBgColor',3,'navigationText',4,'navigationTextStyle',5],[],e,s,gg)
_(cJD,hKD)
var oLD=_mz(z,'exception',['bindrefresh',8,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(cJD,oLD)
var cMD=_n('view')
_rz(z,cMD,'class',12,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,13,e,s,gg)){oND.wxVkey=1
var tQD=_v()
_(oND,tQD)
if(_oz(z,14,e,s,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,15,e,s,gg)){lOD.wxVkey=1
var eRD=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,18,e,s,gg)){bSD.wxVkey=1
var oTD=_v()
_(bSD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_v()
_(cXD,oZD)
if(_oz(z,22,fWD,oVD,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',23,fWD,oVD,gg)
var l3D=_v()
_(c1D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_v()
_(b7D,x9D)
if(_oz(z,27,e6D,t5D,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_v()
_(oDE,oFE)
if(_oz(z,31,hCE,cBE,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
return oDE
}
o0D.wxXCkey=2
_2z(z,29,fAE,e6D,t5D,gg,o0D,'seat','index','j')
}
x9D.wxXCkey=1
return b7D
}
l3D.wxXCkey=2
_2z(z,25,a4D,fWD,oVD,gg,l3D,'rows','index','i')
var o2D=_v()
_(c1D,o2D)
if(_oz(z,32,fWD,oVD,gg)){o2D.wxVkey=1
var lGE=_v()
_(o2D,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_v()
_(bKE,xME)
if(_oz(z,36,eJE,tIE,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
return bKE
}
lGE.wxXCkey=2
_2z(z,35,aHE,fWD,oVD,gg,lGE,'row','index','')
}
o2D.wxXCkey=1
_(oZD,c1D)
}
else{oZD.wxVkey=2
}
oZD.wxXCkey=1
return cXD
}
oTD.wxXCkey=2
_2z(z,20,xUD,e,s,gg,oTD,'session','index','index')
}
else{bSD.wxVkey=2
}
bSD.wxXCkey=1
_(lOD,eRD)
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,37,e,s,gg)){aPD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
_(cJD,cMD)
_(r,cJD)
var fID=_v()
_(r,fID)
if(_oz(z,38,e,s,gg)){fID.wxVkey=1
var oNE=_v()
_(fID,oNE)
var fOE=_oz(z,40,e,s,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],1,5769)
}
_ic(x[2],e_,x[0],e,s,r,gg);
fID.wxXCkey=1
xGD.pop()
oHD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-page.wxml'] = [$gwx42_XC_4, './pages/xuanfa/celebrity/order-page.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-page.wxml'] = $gwx42_XC_4( './pages/xuanfa/celebrity/order-page.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-page";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-page.js";define("pages/xuanfa/celebrity/order-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function a(n,i){try{var r=e[n](i),s=r.value}catch(t){return void o(t)}if(!r.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},o=require("../_celebrity"),a=require("../constant/_celebrity"),n=getApp(),i={navigationText:"",navigationFontColor:"#000000",navigationBgColor:"#fff",backImageColor:"#fff"},r={navigationText:"影人云包场",navigationFontColor:"#000",navigationBgColor:"#fff",backImageColor:"#000"},s="c_movie_o2hcvi7v";n.MoviePage({val_cid:s,data:{loading:!0,exception:{type:0},customBack:null,navigator:i,modalInfo:{content:"",okText:"",cancelText:""},activity:null,sessionList:null,showSeatList:[]},onLoad:function(e){var o=this;this.options=e,n.checkLogin(t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o.loginAfter();case 1:case"end":return t.stop()}}),t,o)}))))},loginAfter:function(){if(!this.options.activityCode)return this.setData({navigator:r,exception:{type:2}}),void wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"});this.initData(),this.statusBarHeight(),this.setData({customBack:this.customBack.bind(this)})},onShow:function(){this.isFirstRender?this.getSessionList():this.isFirstRender=!0},onHide:function(){this.stopTimer()},onUnload:function(){this.unCancel||this.cancelActivity(),this.stopTimer()},statusBarHeight:function(){var t=n.systemInfoSync();this.setData({stickyTop:n.px2rpx(t.statusBarHeight)+90})},onPageScroll:function(t){var e=t.scrollTop,o=this.data,a=o.isSticky,n=o.activity;n&&(e>=144&&!a?(this.setData({isSticky:!0,navigator:r}),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"})):e<144&&a&&(this.setData({isSticky:!1,navigator:{navigationText:"",navigationFontColor:"",navigationBgColor:n.bgColor,backImageColor:"#fff"}}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000"})))},customBack:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var o,n,i,r,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=e.data,n=o.findShowStatus,i=o.lockSeatStatus,r=o.remainSecond,s=o.risk,n===a.FIND_SHOW_STATUS.SUCCESS&&(i===a.LOCK_SEAT_STATUS.START||i===a.LOCK_SEAT_STATUS.SUCCESS&&r>0)?(c=s?"多次重复锁座将限制使用包场功能":"返回后，当前锁定的座位将不再保留",e.setData({showModal:!0,modalType:s?a.ORDER_MODAL_TYPE.RISK:a.ORDER_MODAL_TYPE.LOCK_SEAT,modalInfo:{content:c,cancelText:"返回",okText:"继续包场"}}),e.stats("view",s?"b_movie_bvoozrus_mv":"b_movie_tg8apo72_mv")):e.onTapNavBack();case 2:case"end":return t.stop()}}),t,e)})))()},initData:function(){this.getActivity()},formatData:function(t){var e=t.condition,o=void 0===e?{}:e,n=o.cityName,i=o.showTimeType,r=o.dateRangeStart,s=o.dateRangeEnd,c=[];return n&&c.push(n),a.SHOW_TIME_TYPE_DESC[i]&&c.push(a.SHOW_TIME_TYPE_DESC[i]),r&&s&&(r===s?c.push(""+r):c.push(r+"~"+s)),t.conditionStr=c.join("，"),t},addCaptureScreenEvent:function(){var t=this;this.hasAddCapture||(this.hasAddCapture=!0,wx.onUserCaptureScreen((function(e){var o=t.data.movieId;t.stats("view","b_movie_1rt445aq_mv",{movie_id:o,custom:{page_cid:s}})})))},setPageBackgroundColor:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"#fff";wx.setBackgroundColor({backgroundColorTop:t})},getActivity:function(){var t=this;(0,o.fetchActivity)(this.options.activityCode).then((function(o){var a=o.success,n=o.data,r=o.errMsg;if(!a)throw new Error(r||"网络开小差了，请稍后重试~");var s=t.formatData(n);t.setData({activity:s,navigator:e({},i,{navigationBgColor:s.bgColor})},(function(){t.getSessionList(),t.addCaptureScreenEvent(),t.setPageBackgroundColor(s.bgColor)})),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000"})})).catch((function(e){t.setData({navigator:r,exception:{type:2}}),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"}),t.setPageBackgroundColor(),t.getSessionList(),t.reportError({message:"影人云包场 - 下单页 - 活动详情接口获取失败",err:e})}))},calSessionColumns:function(t){return Array.isArray(t)?t.map((function(t){return t&&Array.isArray(t.seatList)&&(t.showDoubleColumns=t.seatList.every((function(t){return t.rowSeatList.length<=4}))),t})):arr},getSessionList:function(){var t=this;if(!this.requesting){this.requesting=!0;var n=this.data,i=n.showSeatList,r=n.activity,s=this.options.ticketNumber;(0,o.fetchSessionList)(this.options.activityCode).then((function(o){t.requesting=!1;var n=o.success,c=o.data,u=o.errMsg;if(!n)throw new Error(u||"网络开小差了，请稍后重试~");var f=[].concat(function(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}(c.shows)),l="00:00";if(c.findShowStatus===a.FIND_SHOW_STATUS.WILL_START||c.findShowStatus===a.FIND_SHOW_STATUS.FINDING||c.findShowStatus===a.FIND_SHOW_STATUS.SUCCESS&&c.lockSeatStatus===a.LOCK_SEAT_STATUS.WAIT||c.findShowStatus===a.FIND_SHOW_STATUS.SUCCESS&&c.lockSeatStatus===a.LOCK_SEAT_STATUS.START){var S=f.length;f.length=c.showCount,f=f.fill(null,S,c.showCount),!t.timer&&t.startTimer()}else if(c.findShowStatus===a.FIND_SHOW_STATUS.SUCCESS&&c.lockSeatStatus===a.LOCK_SEAT_STATUS.SUCCESS){t.stopTimer(),l=t.formatTime(c.remainSecond);var h=s;r&&r.showCount&&(h=r.showCount),f.length<h&&wx.showToast({title:"影片太火热，原包场条件仅可包"+f.length+"场",icon:"none",duration:2500}),1!==c.shows.length||i.length||(i[0]=!0,t.setData({showSeatList:i})),t.timer=setInterval((function(){var e=t.data.remainSecond;if(e-1>0){var o=t.formatTime(e-1);t.setData({remainSecondFormat:o,remainSecond:e-1})}else t.setData({remainSecondFormat:"00:00",remainSecond:0,showModal:!0,modalType:a.ORDER_MODAL_TYPE.TIME_OUT,modalInfo:{content:"超时未完成下单支付，已释放场次座位",cancelText:"",okText:"返回影人云包场"}}),t.cancelActivity(),t.stopTimer(),t.stats("view","b_movie_10jpp8zp_mv")}),1e3)}else t.stopTimer();f=t.calSessionColumns(f),t.setData(e({},c,{loading:!1,remainSecondFormat:l,sessionList:f})),t.stats("view","b_movie_j9o5vz9y_mv")})).catch((function(e){t.requesting=!1,t.setData({loading:!1,findShowStatus:a.FIND_SHOW_STATUS.FAIL,sessionList:null,exception:{type:2}}),t.stopTimer(),t.reportError({message:"影人云包场 - 下单页 - 寻场接口获取失败",err:e})}))}},startTimer:function(){var t=this;this.stopTimer(),this.timer=setInterval((function(){t.getSessionList()}),1e3)},stopTimer:function(){this.timer&&clearInterval(this.timer),this.timer=null},formatTime:function(t){return("0"+Math.floor(t/60)).slice(-2)+":"+("0"+t%60).slice(-2)},calcSeatSize:function(){var t=50*totalRow,e=50*totalCol;return totalCol,totalCol,{seatHeight:t,seatWidth:e}},calcSeatPos:function(t){var e=this.calcSeatSize(),o=e.seatWidth;return e.seatHeight,{seatTop:0,seatLeft:(750-o*t.scaleTo)/2}},getScaleInfo:function(){var t,e=this.calcSeatSize(),o=e.seatWidth,a=(e.seatHeight,750/o);a=a>1?1:a,t=o<750?1:a;var n=this.calcSeatPos({scaleTo:t});return{scaleTo:t,seatTop:n.seatTop,seatLeft:n.seatLeft}},cancelActivity:function(){var t=this;(0,o.fetchCancelActivity)(this.options.activityCode).then().catch((function(e){t.reportError({message:"影人云包场 - 下单页 - 释放场次接口获取失败",err:e})}))},onToggleSeat:function(t){var e=this.data.showSeatList,o=t.currentTarget.dataset.index;e[o]=!e[o],this.setData({showSeatList:e})},submitPay:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,r,s,c,u,f,l,S,h,v,g,d,T;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.requesting){t.next=2;break}return t.abrupt("return");case 2:return e.requesting=!0,i=e.data,r=i.totalTicketNumber,s=i.payTotalMoney,c=i.activity,u=i.payEndTime,f=e.options,l=f.activityCode,S=f.dealId,h=n.getApiEnv(),t.next=8,n.getFingerprint();case 8:v=t.sent,g=JSON.stringify({}),d=JSON.stringify(a.MERCHANT_INFO[h]||{}),T={skuInfoList:JSON.stringify([{skuId:c.dealId||S,quantity:r}]),userInfo:JSON.stringify({openid:n.$openId,wxAppId:n.appId}),merchantInfo:d,promotionInfo:g,payInfo:JSON.stringify({payMoney:s,payPlatform:3,cancelTime:u}),clientInfo:JSON.stringify({channelId:n.channelId,clientType:n.clientType,versionName:n.version,uuid:n.$uuid,fingerprint:v,ci:c.cityId||""}),logisticsInfo:g,cartInfo:g,uniqueKey:l},wx.showLoading({title:"下单支付中",mask:!0}),(0,o.submitSkuOrder)(T,e.successCallback).then().catch((function(t){wx.showToast({title:t.message||"服务器异常，请稍后再试",icon:"none",duration:2500}),e.reportError({message:"影人云包场 - 下单页 - 下单获取失败",err:t})})).finally((function(){e.requesting=!1,wx.hideLoading()}));case 14:case"end":return t.stop()}}),t,e)})))()},successCallback:function(t){this.unCancel=!0,wx.redirectTo({url:t})},onOk:function(){var t=this.data.modalType;t===a.ORDER_MODAL_TYPE.TIME_OUT?(this.setData({showModal:!1,modalInfo:{},modalType:""}),this.onTapNavBack()):t!==a.ORDER_MODAL_TYPE.LOCK_SEAT&&t!==a.ORDER_MODAL_TYPE.RISK||(this.setData({showModal:!1,modalInfo:{},modalType:""}),this.stats(t===a.ORDER_MODAL_TYPE.RISK?"b_movie_6tkt0qlj_mc":"b_movie_t78tyjoo_mc"))},onCancel:function(){var t=this.data.modalType;t!==a.ORDER_MODAL_TYPE.LOCK_SEAT&&t!==a.ORDER_MODAL_TYPE.RISK||(this.stats(t===a.ORDER_MODAL_TYPE.RISK?"b_movie_7j0faw7l_mc":"b_movie_gj580udn_mc"),this.onTapNavBack())},onTapNavBack:function(){n.goto(-1)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-page.js'});require("pages/xuanfa/celebrity/order-page.js");$gwx42_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_5 || [];
function gz$gwx42_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'payResult'])
Z([3,'网络异常，请稍后重试'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'order-result'])
Z([a,[3,'background-color: '],[[7],[3,'backgroundColor']]])
Z([[7],[3,'tips']])
Z([[7],[3,'celebrityName']])
Z([[2,'||'],[[2,'==='],[[7],[3,'issueStatus']],[1,2]],[[2,'==='],[[7],[3,'issueStatus']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_5=true;
var x=['./pages/xuanfa/celebrity/order-result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_5_1()
var cSE=e_[x[0]].j
var lUE=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,lUE)
var oTE=_v()
_(r,oTE)
if(_oz(z,4,e,s,gg)){oTE.wxVkey=1
var aVE=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,7,e,s,gg)){tWE.wxVkey=1
}
var eXE=_v()
_(aVE,eXE)
if(_oz(z,8,e,s,gg)){eXE.wxVkey=1
}
var bYE=_v()
_(aVE,bYE)
if(_oz(z,9,e,s,gg)){bYE.wxVkey=1
}
tWE.wxXCkey=1
eXE.wxXCkey=1
bYE.wxXCkey=1
_(oTE,aVE)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oTE.wxXCkey=1
cSE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-result.wxml'] = [$gwx42_XC_5, './pages/xuanfa/celebrity/order-result.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-result.wxml'] = $gwx42_XC_5( './pages/xuanfa/celebrity/order-result.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-result.js";define("pages/xuanfa/celebrity/order-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function o(n,i){try{var a=t[n](i),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},r=require("../_celebrity"),o=require("../constant/_celebrity"),n=getApp();n.MoviePage({val_cid:"c_movie_xed8us14",data:{loading:!0,exception:{type:0},movie:{},issuseStatusConfig:o.ISSUSE_STATUS_CONFIG},onLoad:function(t){var r=this;this.options=t,n.checkLogin(e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.loginAfter();case 1:case"end":return e.stop()}}),e,r)}))))},loginAfter:function(){this.options.orderId?this.payResult():this.setData({exception:{type:2}})},onShow:function(){this.isPageHidden=!1,this.isFirstRender?this.payResult():this.isFirstRender=!0},onHide:function(){this.isPageHidden=!0,this.stopTimer()},onUnload:function(){this.isPageHidden=!0,this.stopTimer();var e=this.data.issueStatus,t=this.getOpenerEventChannel();t&&t.emit&&t.emit("orderResultRefresh",{status:e})},setPageBackgroundColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"#fff";wx.setBackgroundColor({backgroundColorTop:e})},payResult:function(){var n=this;return e(regeneratorRuntime.mark((function e(){var i,a,s,u,c,f;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.options.orderId,e.prev=1,e.next=4,(0,r.fetchPayResult)(i);case 4:if(a=e.sent,!n.isPageHidden){e.next=7;break}return e.abrupt("return");case 7:if(s=a.success,u=a.data,c=a.error,!s){e.next=17;break}(f=u.issueStatus)===o.ISSUE_STATUS.NOPAY||f===o.ISSUE_STATUS.START?n.startTimer():f!==o.ISSUE_STATUS.SUCCESS&&f!==o.ISSUE_STATUS.FAIL||(n.stopTimer(),n.stats("view",f===o.ISSUE_STATUS.SUCCESS?"b_movie_94jgfjx3_mv":"b_movie_em2wupcp_mv")),n.setData(t({loading:!1,exception:{type:0}},u)),n.setPageBackgroundColor(u.backgroundColor),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:u.backgroundColor}),wx.setNavigationBarTitle({title:""}),e.next=18;break;case 17:throw new Error(c.message||"网络开小差了，请稍后重试~");case 18:e.next=28;break;case 20:e.prev=20,e.t0=e.catch(1),n.setPageBackgroundColor(),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"}),wx.setNavigationBarTitle({title:"影人云包场"}),n.setData({exception:{type:2}}),n.stopTimer(),n.reportError({message:"影人云包场 - 支付结果页 - 支付详情获取失败",err:e.t0});case 28:case"end":return e.stop()}}),e,n,[[1,20]])})))()},startTimer:function(){var e=this;this.stopTimer(),this.timer=setTimeout((function(){e.isPageHidden||e.payResult()}),1e3)},stopTimer:function(){this.timer&&clearTimeout(this.timer),this.timer=null},createShareCard:function(){var e=this.data.orderId;n.goto("/pages/xuanfa/celebrity/order-share?orderId="+e,!0)},toOrderDetail:function(){var e=this.data.orderId;n.goto("/pages/xuanfa/celebrity/order-detail?orderId="+e,!0)},onTapNavBack:function(){n.goto(-1)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-result.js'});require("pages/xuanfa/celebrity/order-result.js");$gwx42_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_6 || [];
function gz$gwx42_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_6=true;
var x=['./pages/xuanfa/celebrity/order-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_6_1()
var x1E=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
x1E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-share.wxml'] = [$gwx42_XC_6, './pages/xuanfa/celebrity/order-share.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-share.wxml'] = $gwx42_XC_6( './pages/xuanfa/celebrity/order-share.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-share.js";define("pages/xuanfa/celebrity/order-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(a,o){try{var n=t[a](o),d=n.value}catch(e){return void r(e)}if(!n.done)return Promise.resolve(d).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(d)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],i=!0,a=!1,o=void 0;try{for(var n,d=e[Symbol.iterator]();!(i=(n=d.next()).done)&&(r.push(n.value),!t||r.length!==t);i=!0);}catch(e){a=!0,o=e}finally{try{!i&&d.return&&d.return()}finally{if(a)throw o}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=require("../../../scripts/utils"),o=require("../../../scripts/wxacode-unlimit"),n=require("../_celebrity"),d=require("../constant/_image"),h=require("../_utils"),g="https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5cea40516e3814dc0d64af25519df20.png?imageMogr2/thumbnail/2500x2500%3E",s=getApp(),c={activityKey:"b2RxN9R/0P8WfcaOeJADgLrldshQBZI/",activityId:"70D54D348662E0F149CD378E9C6987BB"},l=750,x=0;s.MoviePage({val_cid:"",data:{arrowIcon:d.rightArrowYellow},onLoad:function(e){wx.hideShareMenu(),this.options=e,this.count=0,wx.showLoading({title:"分享图生成中",mask:!0}),this.initData()},initData:function(){var e=this,a=this.options.orderId;this.fetchDataTimer&&clearTimeout(this.fetchDataTimer),x=0;var d=s.$systemInfo.screenWidth;2*d>750&&(l=2*d),(0,n.getShareCardInfo)(a).then(function(){var a=t(regeneratorRuntime.mark((function t(a){var n,d,h,g,c,l,x,u,m,f,p,y;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(d=(n=a||{}).success,(h=n.data)&&d){t.next=10;break}if(!(e.count<=5)){t.next=6;break}return e.count++,e.fetchDataTimer=setTimeout((function(){e.initData()}),2e3),t.abrupt("return");case 6:return wx.hideLoading(),wx.showToast({title:"数据获取失败，请稍后重试",icon:"none"}),e.reportError({message:"影人云包场 - 分享卡 - 分享卡接口数据返回false"}),t.abrupt("return");case 10:c=(g=h||{}).shareType,l=g.celebrityImage,x=g.posterUrl,u=g.shareUrl,m=g.showList,f=void 0===m?[]:m,p="",y=Array.isArray(f)&&f[0].shareImageUrl||"",1!==c&&3!==c||(p=s.img(x)),2===c&&(p=s.img(l)),Promise.all([p&&s.wx2promiseify(wx.getImageInfo,{src:p}),y&&s.wx2promiseify(wx.getImageInfo,{src:y}),(0,o.getRockQRCode)({pageUrl:u||"",pathDesc:"分享红包",isRedirect:!1,cloudBiz:1})]).then((function(t){var a=i(t||[],3),o=a[0],n=a[1],d=a[2],g=r({},h,{imageInfo:o,seatImageInfo:n,qrCode:d});e.setData({shareData:g},(function(){e.generate2Image()}))})).catch((function(t){wx.hideLoading(),e.reportError({message:"影人云包场 - 分享卡 - 生成code小程序码失败",err:t}),wx.showToast({title:"图片生成失败",icon:"none"})}));case 16:case"end":return t.stop()}}),t,e)})));return function(e){return a.apply(this,arguments)}}()).catch((function(t){wx.hideLoading(),e.reportError({message:"影人云包场 - 分享卡 - 分享数据获取异常",err:t}),wx.showToast({title:"图片生成失败",icon:"none"})}))},generate2Image:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.getShareConfig(),t.next=3,s.generateImage(r);case 3:i=t.sent,e.downloadImg(i);case 5:case"end":return t.stop()}}),t,e)})))()},createMovieBgInfoArr:function(e){var t=this.data.shareData||{},r=t.posterUrl,i=t.movieImageColor,o=t.imageInfo,n=this.getImageHeight(o,e),d=n.imageHeight;return{bgImgArr:[{drawType:"image",url:r,y:0,width:n.imageWidth,height:d,zIndex:2,blur:10}],bgRectArr:[{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:1,backgroundColor:"#000000"},{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:3,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(0, 0, 0, 0)"},{position:1,color:"rgba(0, 0, 0, 1)"}],startX:l/2,startY:0,endX:l/2,endY:e}}},{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:4,backgroundColor:(0,a.hexToRgba)(i,.5)},{drawType:"rect",x:0,y:0,height:.6*e,width:l,zIndex:5,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.hexToRgba)(i,0)},{position:1,color:i}],startX:l/2,startY:0,endX:l/2,endY:.6*e}}},{drawType:"rect",x:0,y:.6*e,height:e,width:l,zIndex:5,backgroundColor:i}]}},createCelebrityBgInfoArr:function(e){var t=this.data.shareData||{},r=t.celebrityImage,i=t.celebrityImageColor,a=t.imageInfo,o=this.getImageHeight(a,540),n=o.imageHeight,d=o.imageWidth,h=r;return r&&d&&n&&(h=s.img(r,d,n)),{bgImgArr:[{drawType:"image",url:h,x:0,y:0,width:d,height:n,zIndex:2}],bgRectArr:[{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:1,backgroundColor:i}]}},getImageHeight:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:l,i=e||{},a=i.height,o=i.width,n=t,d=r;return a&&o&&(n=Math.floor(d*(a/o))),{imageHeight:n,imageWidth:d}},bgInfoArr:function(e){var t=(this.data.shareData||{}).shareType,r=void 0;return 1===t&&(r=this.createMovieBgInfoArr(e)),2===t&&(r=this.createCelebrityBgInfoArr(e)),r},createMovieHeaderInfoArr:function(){var e=this.data.shareData||{},t=e.celebrityAvatar,r=e.movieName,i=e.celebrityRole,a=e.celebrityName,o=e.realTotalShowNum,n=e.ticketIssueTotalCount,h=(e.roleType,e.roleModifier),g=l/2,c=s.img(t||d.defaultAvatarUrl,260,260),u={drawType:"avatar",url:c,x:g,y:239,zIndex:6,radius:130,borderColor:"rgba(255,214,169,0.60)",borderWidth:3},m={drawType:"image",url:c,x:g,y:239,width:260,height:260,borderRadius:130,borderColor:"rgba(255,214,169,0.60)",borderWidth:1,zIndex:6},f={drawType:"text",text:a,x:g,y:x+=389,fontSize:56,lineHeight:70,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"center",textBaseline:"top",zIndex:6},p={drawType:"text",text:"获得"+o+"场影人云包场 共"+n+"张票",x:g,y:x+=82,fontSize:40,lineHeight:50,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"center",textBaseline:"top",zIndex:6},y=(l-435)/2,w={drawType:"rect",x:y,y:x+=60,width:435,height:1,zIndex:6,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(255,250,214,0.00)"},{position:.51,color:"#FFFAD6"},{position:1,color:"rgba(255,248,209,0.00)"}],startX:y,startY:y+217.5,endX:y+435,endY:y+217.5}}};x+=11;var I=""+(h||"")+(i&&i.split("/")[0]||""),A="《"+r+"》"+I,T=30-I.length-3;r&&r.length>T&&(A="《"+r.substring(0,T)+(r.length>T?"...》":"》")+I);var b={drawType:"text",text:A,x:g,y:x,fontSize:26,lineHeight:32,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"center",textBaseline:"top",zIndex:6};return x+=62,{headerAvatarArr:[u],headerImageArr:[m],headerTextArr:[f,p,b],headerRectArr:[w],headerImgArr:[]}},createCelebrityHeaderInfoArr:function(){var e=this.data.shareData||{},t=e.celebrityName,r=e.englishName,i=e.celebrityImageColor,o=e.movieName,n=e.celebrityRole,d=e.realTotalShowNum,h=e.ticketIssueTotalCount,g=e.imageInfo,c=e.roleModifier,u=292,m=this.getImageHeight(g,540).imageHeight,f=248/540*m,p=function(e){return e/248*f},y={drawType:"rect",x:0,y:(u=u/540*m)+f-190,height:190,width:l,zIndex:4,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.hexToRgba)(i,0)},{position:1,color:i}],startX:l/2,startY:u+f-190,endX:l/2,endY:m}}},w={drawType:"rect",x:0,y:u,height:f,width:l,zIndex:3,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.hexToRgba)(i,0)},{position:1,color:(0,a.hexToRgba)(i,.7)}],startX:l/2,startY:u,endX:l/2,endY:m,blur:8}}},I=l-160-40,A=u+p(71),T={drawType:"image",x:I,y:A,url:s.img("https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5cea4e325b283cbce23539da6df5bcc.png?imageMogr2/thumbnail/2500x2500%3E",160,160),height:160,width:160,zIndex:5},b="包场"+d+"场",v=""+h,F=this.getTextWidth(b,24,"PingFangSC-Medium"),R=this.getTextWidth(v,30,"PingFangSC-Semibold"),C=(160-(R+10+this.getTextWidth("张票",24,"PingFangSC-Semibold")))/2,z={drawType:"text",x:I+(160-F)/2,y:A+40,zIndex:6,color:"#FFFEC7",text:b,textAlign:"left",textBaseline:"top",fontSize:24,lineHeight:33,fontFamily:"PingFangSC-Medium",fontWeight:400},S={drawType:"text",x:I+C,y:A+71,zIndex:6,color:"#FFFAD6",text:v,textAlign:"left",textBaseline:"top",fontSize:30,lineHeight:42,fontFamily:"PingFangSC-Semibold",fontWeight:400},B={drawType:"text",x:I+C+R+10,y:A+74,zIndex:6,color:"#FFFAD6",text:"张票",textAlign:"left",textBaseline:"top",fontSize:24,lineHeight:33,fontFamily:"PingFangSC-Semibold",fontWeight:400};x+=u+p(51);var H={drawType:"text",x:40,y:x+=r?0:38,zIndex:6,color:"#FFFFFF",text:t||"",textAlign:"left",textBaseline:"top",fontSize:42,lineHeight:48,fontFamily:"PingFangSC-Medium",fontWeight:400},D=void 0;r&&(D={drawType:"text",x:40,y:x+=60,zIndex:6,color:"rgba(255, 255, 255, 0.4)",text:r||"",textAlign:"left",textBaseline:"top",fontSize:24,lineHeight:26,fontFamily:"PingFangSC-Regular",fontWeight:400}),x+=30+(r?26:38);var k=o&&"《"+(o.length>18?o.substring(0,18)+"...":o)+"》",W={drawType:"text",x:30,y:x,zIndex:6,color:"rgba(255, 255, 255, 0.8)",text:k||"",textAlign:"left",textBaseline:"top",fontSize:22,lineHeight:26,fontFamily:"PingFangSC-Regular",fontWeight:400};x+=38;var Y=(c||"")+" "+(n&&n.split("/")[0]||""),M={drawType:"text",x:40,y:x,zIndex:6,color:"rgba(255, 255, 255, 0.8)",text:Y,textAlign:"left",textBaseline:"top",fontSize:22,lineHeight:26,fontFamily:"PingFangSC-Regular",fontWeight:400};x+=56,r||(x+=18);var L=[H,W,M,z,S,B];return D&&L.push(D),{headerAvatarArr:[],headerTextArr:L,headerRectArr:[y,w],headerImgArr:[T]}},createSeatCardMarksText:function(){var e=this.data.shareData||{},t=e.shareType,r=e.nickName,i=e.greetings,a=1===t?"YOUSHEhaoshenti":"PingFangSC-Regular",o=0,n={drawType:"image",x:50,y:o=x+30,height:48,width:60,url:s.img(g,60,48),zIndex:8},d={drawType:"text",x:120,y:(o+=20)-2,text:i,fontSize:28,lineHeight:28,color:"#FFFAD6",fontFamily:a,fontWeight:400,textAlign:"left",textBaseline:"top",zIndex:8};o+=28;var h=(r||"")+"送出",c=this.getTextWidth(h,28),u={drawType:"image",x:l-30-30-c-20-272-2*h.length,y:o+38,width:272,height:1,url:s.img("https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14fcf77e77e1b786c75440ed3d2d37e.png?imageMogr2/thumbnail/2500x2500%3E",272,1),zIndex:8},m={drawType:"text",x:l-30-30,y:o+=20,text:h,fontSize:28,lineHeight:28,color:"#FFFAD6",fontFamily:a,fontWeight:400,textAlign:"right",textBaseline:"top",zIndex:8},f={drawType:"image",x:l-30-30-48,y:o+=38,height:40,width:48,url:s.img("https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c5cea40515c2993b69ef94e661789b47.png?imageMogr2/thumbnail/2500x2500%3E",48,40),zIndex:8};return{marksHeight:(o+=50)-x,marksContentTextArr:[d,m],marksContentImageArr:[n,f,u]}},createMovieSeatCardBg:function(e){var t=(this.data.shareData||{}).movieImageColor,r=l-60;return[{drawType:"rect",x:30,y:x,height:e,width:r,zIndex:6,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.darkenHexColor)(t,35)},{position:1,color:t}],startX:l/2,startY:x,endX:l/2,endY:e+x}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0},{drawType:"rect",x:31,y:x+1,height:e,width:r-2,zIndex:7,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.darkenHexColor)(t,10)},{position:1,color:t}],startX:l/2,startY:x+1,endX:l/2,endY:e+x+1}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0}]},createCelebritySeatCardBg:function(e){var t=(this.data.shareData||{}).celebrityImageColor,r=l-60,i={drawType:"rect",x:30,y:x,height:e,width:r,zIndex:5,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.darkenHexColor)(t,20)},{position:1,color:t}],startX:l/2,startY:x,endX:l/2,endY:e+x}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0},o={drawType:"rect",x:31,y:x+1,height:e,width:r-2,zIndex:6,backgroundColor:t,borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0};return[i,{drawType:"rect",x:31,y:x+1,height:e,width:r-2,zIndex:7,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(0, 0, 0, 0.1)"},{position:1,color:(0,a.hexToRgba)(t,.7)}],startX:l/2,startY:x+1,endX:l/2,endY:e+x+1}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0},o]},createSeatCardBgInfo:function(e){var t=(this.data.shareData||{}).shareType,r=[];return 1===t&&(r=this.createMovieSeatCardBg(e)),2===t&&(r=this.createCelebritySeatCardBg(e)),r},getTextWidth:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"PingFangSC-Regular";return this.canvasContext.font=t+"px "+r,this.canvasContext.measureText(e.toString()).width},getProcessedText:function(e,t,r){for(var i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:20,a=this.getTextRowArr(e,t,i),o=this.getTextWidth("...",i),n=a.slice(0,r),d=n[r-1],h="",g=0;g<d.length&&this.getTextWidth(h,i)+o<t;g++)h+=d[g];var s=h+"...";return r>1?n.splice(1,1,s):n=[s],n},getTextRowArr:function(e,t,r){var i=e.split("");i.push("...");for(var a=[],o="",n=0;n<i.length;n++)this.getTextWidth(o,r)<t?o+=i[n]:(n--,a.push(o),o="");return a.push(o),a},getCinemaNameText:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:20;return this.getTextWidth(e,i)>t*r?this.getProcessedText(e,t,r,i).join(""):e},calcuteMoreSeatArr:function(e,t){var i=this,a=this.data.shareData||{},o=a.showList,n=void 0===o?[]:o,d=a.shareType,h=t||{},g=h.rectImageBgHeight,s=h.rectImageBgWidth,c=h.imageLeftPadding,x=0;return new Array(n.length).fill(e).map((function(e,t){var a=e.x,o=e.y;return t>0&&t%2==0&&(x+=28),o+=Math.floor(t/2)*(g+12+40)+x,t===n.length-1&&t%2==0&&(a=(l-s)/2,"image"===e.drawType&&(a+=c)),t>0&&t%2!=0&&(a=e.x+s+20),"image"===e.drawType&&(e.url=n[t]&&n[t].shareImageUrl),"text"===e.drawType&&(e.text=i.getCinemaNameText(n[t].cinemaName,s-(2===d?20:0)),i.getTextRowArr(n[t].cinemaName,s,20).length<=1&&(a+=(s-i.getTextWidth(n[t].cinemaName,20))/2)),r({},e,{x:a,y:o})}))},createSeatCardInfo:function(e,t){var r=this.data.shareData||{},i=r.showList,a=void 0===i?[]:i,o=r.shareType,n=x+t,d=e||{},h=d.seatImageWidth,g=d.seatImageHeight,s=h+20;if(g>180){var c=g/h;h=(g=180)/c}for(var u=(l-60-h)/2,m=(s-h)/2,f=(200-g)/2,p=30+(1===a.length?u:20+m),y=p-m,w={drawType:"rect",x:y,y:n,width:s,height:200,zIndex:15,borderRadius:16,backgroundColor:"#FFFFFF"},I={drawType:"image",url:a&&a.length>0&&a[0].shareImageUrl,x:p,y:n+f,width:h,height:g,zIndex:16},A=1===o?"YOUSHEhaoshenti":"PingFangSC-Regular",T=a&&a.length>0&&this.getCinemaNameText(a[0].cinemaName,s-(2===o?20:0)),b={drawType:"text",x:y+(1===a.length?s/2:0),y:n+200+12,zIndex:16,color:"rgba(255, 255, 255, 0.7)",text:T,textAlign:a&&a.length>1?"left":"center",textBaseline:"top",fontSize:20,lineHeight:28,fontFamily:A,containerWidth:s},v=[],F=0;F<a.length;F+=2)v.push(28);var R=v.reduce((function(e,t){return 212+e+t}),0)+40*v.length,C=[],z=[],S=[];if(1===a.length)S=[w],C=[I],z=[b];else if(a.length>1){var B={seatImageWidth:h,seatImageHeight:g,rectImageBgHeight:200,rectImageBgWidth:s,imageLeftPadding:m};S=this.calcuteMoreSeatArr(w,B),C=this.calcuteMoreSeatArr(I,B),z=this.calcuteMoreSeatArr(b,B)}return{seatInfoHeight:R,seatImageArr:C,seatTextArr:z,seatRectArr:S}},calcuteSeatImageSize:function(){var e=(this.data.shareData||{}).seatImageInfo,t=(l-100-20)/2-20,r=180,i=this.getImageHeight(e,r,t),a=i.imageHeight;return{seatImageWidth:t=i.imageWidth,seatImageHeight:r=a}},createSeatContentInfoArr:function(){var t=this.calcuteSeatImageSize(),r=this.createSeatCardMarksText(),i=r.marksHeight,a=r.marksContentTextArr,o=r.marksContentImageArr,n=this.createSeatCardInfo(t,i),d=n.seatInfoHeight,h=n.seatImageArr,g=n.seatTextArr,s=n.seatRectArr,c=i+d,l=this.createSeatCardBgInfo(c),u=[].concat(e(o),e(h)),m=[].concat(e(a),e(g)),f=[].concat(e(l),e(s));return x+=c,{contentRectArr:f,contentImgArr:u,contentTextArr:m}},createQRCodeArr:function(){var e=this.data.shareData||{},t=e.activityEndTime,r=e.qrCode,i=e.shareType,o=l-60,n=7,d={drawType:"rect",x:30,y:x,zIndex:n,height:180,width:o,borderRadius:16,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(0, 0, 0, 0.2)"},{position:.98,color:"rgba(0, 0, 0, 0.2)"}],startX:30,startY:x,endX:30+o,endY:x}}};n++;var h={drawType:"rect",x:60,y:x+=30,zIndex:n,height:120,width:120,borderRadius:12,color:"#FFFFFF"};n++;var g={drawType:"image",x:60,y:x,zIndex:n,height:120,width:120,url:s.img(r,120,120),borderRadius:12},c=1===i?"YOUSHEhaoshenti":"PingFangSC-Regular",u="领取截止至"+(0,a.formatDate)(t,"yyyy年M月d日hh:mm:ss");n++;var m={drawType:"text",text:"长按扫码，免费领取限量观影票",x:196,y:x+24,zIndex:n,fontSize:28,fontWeight:400,fontFamily:c,color:"#FFFFFF",textAlign:"left",textBaseline:"top"},f={drawType:"text",text:u,x:196,y:x+20+36+8+4,zIndex:n,fontSize:28,fontWeight:400,fontFamily:c,textAlign:"left",color:"rgba(255, 255, 255, 0.8)",textBaseline:"top"};return x+=180,{qrCodeImgArr:[g],qrCodeRectArr:[d,h],qrCodeTextArr:[m,f]}},getBaseDrawData:function(){var t=1===(this.data.shareData||{}).shareType?this.createMovieHeaderInfoArr():this.createCelebrityHeaderInfoArr(),r=t.headerAvatarArr,i=void 0===r?[]:r,a=(t.headerImageArr,t.headerTextArr),o=void 0===a?[]:a,n=t.headerRectArr,d=void 0===n?[]:n,h=t.headerImgArr,g=void 0===h?[]:h,s=this.createSeatContentInfoArr(),c=s.contentRectArr,u=s.contentImgArr,m=s.contentTextArr,f=this.createQRCodeArr(),p=f.qrCodeImgArr,y=f.qrCodeRectArr,w=f.qrCodeTextArr,I=this.bgInfoArr(x),A=I.bgImgArr,T=I.bgRectArr;return{width:l,height:x,imgArr:[].concat(e(A),e(g),e(u),e(p)),rectArr:[].concat(e(T),e(c),e(d),e(y)),avatarArr:[].concat(e(i)),circleArr:[],textArr:[].concat(e(o),e(m),e(w)),lineArr:[],shapeArr:[]}},createBoxBgInfoArr:function(e,t){var r=this.data.shareData||{},i=r.posterUrl,o=r.movieImageColor,n=this.getImageHeight(t,e),d=n.imageHeight;return{bgImgArr:[{drawType:"image",url:i,y:0,width:n.imageWidth,height:d,zIndex:2,blur:5}],bgRectArr:[{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:1,backgroundColor:o},{drawType:"rect",x:0,y:0,height:e,width:l,zIndex:3,backgroundColor:"rgba(0, 0, 0, 0.8)"},{drawType:"rect",x:0,y:0,height:e/2,width:l,zIndex:4,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.hexToRgba)(o,.5)},{position:1,color:o}],startX:l/2,startY:0,endX:l/2,endY:e/2}}},{drawType:"rect",x:0,y:e/2,height:e/2,width:l,zIndex:4,backgroundColor:o}]}},createBoxHeaderInfoArr:function(){var e=this.data.shareData||{},t=e.celebrityAvatar,r=e.celebrityName,i=e.roleModifier,a=e.celebrityRole,o=e.movieName,n=e.realTotalShowNum,g=e.ticketIssueTotalCount,c=s.img(t||d.defaultAvatarUrl,{w:110,h:110,l:0}),u=r.length;r&&r.length>=6&&(r=r.slice(0,5)+"...",u=6);var m=50*u,f=this.getTextWidth(r,50);f=f<m?m:f,f-=3*u;var p=a&&a.split("/")[0]||"",y="》"+(i||"")+(p=p&&(0,h.byteLength)(p)>8?p.slice(0,4)+"...":p),w="/《"+o+y,I=this.getTextWidth(o,26),A=f+4+this.getTextWidth("/《",26)+this.getTextWidth(y,26),T=A+I,b="获得"+n+"场影人云包场 共"+g+"张票",v=this.getTextWidth(b,32),F=30,R=void 0,C=l-60-110-12;if(T>C){var z=C-A,S=this.getProcessedText(o,z,1,26);w="/《"+(S&&S.join(""))+y}else R=Math.max(w.length,b.length),F=(l-110-12-Math.max(T,v))/2+R;var B=F+110+12,H={drawType:"image",url:c,x:F,y:x+=99,width:110,height:110,borderRadius:55,borderColor:"rgba(255,214,169,0.60)",borderWidth:1,zIndex:5},D={drawType:"text",text:r,x:B,y:x+=2,fontSize:50,lineHeight:64,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"left",textBaseline:"top",zIndex:5},k={drawType:"text",text:w,x:B+f+4,y:x+26,fontSize:26,lineHeight:32,fontFamily:"YOUSHEhaoshenti",color:"rgba(255, 250, 214, 0.6)",textAlign:"left",textBaseline:"top",zIndex:5},W={drawType:"text",text:b,x:B,y:x+=65,fontSize:32,lineHeight:44,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"left",textBaseline:"top",zIndex:5};return x+=94,{headerImgArr:[H],headerTextArr:[D,k,W]}},createBoxBgCard:function(e){var t=(this.data.shareData||{}).movieImageColor,r=l-60;return[{drawType:"rect",x:30,y:x,height:e,width:r,zIndex:5,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.darkenHexColor)(t,35)},{position:1,color:t}],startX:l/2,startY:x,endX:l/2,endY:e+x}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0},{drawType:"rect",x:31,y:x+1,height:e+1,width:r-2,zIndex:6,gradient:{type:"linear",options:{colorArr:[{position:0,color:(0,a.darkenHexColor)(t,10)},{position:1,color:t}],startX:l/2,startY:x+1,endX:l/2,endY:e+x+1}},borderTopLeftRadius:30,borderTopRightRadius:40,borderBottomLeftRadius:0,borderBottomRightRadius:0}]},createBoxCardMarksText:function(){var e=this.data.shareData||{},t=(e.shareType,e.nickName),r=e.greetings,i=0,a={drawType:"image",x:60,y:i+=x+30,zIndex:7,height:48,width:60,url:s.img(g,60,48)},o={drawType:"text",x:130,y:(i+=20)-2,text:r,zIndex:7,fontSize:28,lineHeight:28,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"left",textBaseline:"top"};i+=28;var n=(t||"")+"送出",d=this.getTextWidth(n,28),h={drawType:"image",x:l-70-d-10-310-2*n.length,y:i+38,zIndex:7,height:1,width:310,url:s.img("https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14fcf77e77e1b786c75440ed3d2d37e.png?imageMogr2/thumbnail/2500x2500%3E",310,1)},c={drawType:"text",x:l-70,y:i+=24,text:n,zIndex:7,fontSize:28,lineHeight:28,fontFamily:"YOUSHEhaoshenti",color:"#FFFAD6",textAlign:"right",textBaseline:"top"};return{marksHeight:(i+=48)-x,marksContentTextArr:[o,c],marksContentImageArr:[a,h]}},createMovieImage:function(e){var t=this.data.shareData||{},r=t.posterUrl,i=t.imageInfo,a=70,o=l-2*a,n=x+e,d=this.getImageHeight(i,854,o),h=d.imageHeight,g=d.imageWidth,c=r,u=!1,m=g,f=1.5*g;if(h>f){var p=h/g;a+=(m-(g=(h=f)/p))/2,u=!0}var y=[],w=[],I=20;if(u){var A=Math.round((m-g)/2);I=A>0&&A<=10?20-A:A>10&&A<=20?Math.round(A/2):0,y.push({drawType:"image",x:70,y:n,zIndex:7,height:h,width:m,url:s.img(c,{w:m,h:h,c:0}),blur:8,borderRadius:20}),w.push({drawType:"rect",x:70,y:n,zIndex:8,height:h,width:m,borderRadius:20,backgroundColor:"rgba(0,0,0,0.05)"})}return y.push({drawType:"image",x:a,y:n,zIndex:9,height:h,width:g,url:s.img(c,{w:g,h:h,c:0}),borderRadius:I}),{movieImgHeight:(n+=h+40)-x-e,movieImageArr:y,movieRectArr:w}},createBoxContentInfoArr:function(){var t=this.createBoxCardMarksText(),r=t.marksHeight,i=t.marksContentTextArr,a=t.marksContentImageArr,o=this.createMovieImage(r),n=o.movieImgHeight,d=o.movieImageArr,h=o.movieRectArr,g=r+n,s=this.createBoxBgCard(g);x+=g;var c=[].concat(e(a),e(d)),l=[].concat(e(i));return{contentRectArr:[].concat(e(s),e(h)),contentImgArr:c,contentTextArr:l}},createBoxQRCodeArr:function(){var e=this.data.shareData||{},t=e.activityEndTime,r=e.showList,i=e.qrCode,o=l-60,n=x,d={drawType:"rect",x:60,y:n+=30,zIndex:8,height:120,width:120,borderRadius:12,color:"#FFFFFF"},h={drawType:"image",x:60,y:n,zIndex:9,height:120,width:120,url:s.img(i,120,120),borderRadius:12},g={drawType:"text",text:"长按扫码，免费领取限量观影票",x:196,y:n,zIndex:9,fontSize:28,lineHeight:36,fontFamily:"YOUSHEhaoshenti",textAlign:"left",textBaseline:"top",color:"#FFFFFF"},c={drawType:"text",text:"领取截止至"+(0,a.formatDate)(t,"yyyy年M月d日hh:mm:ss"),x:196,y:n+=44,zIndex:9,fontSize:28,lineHeight:36,fontFamily:"YOUSHEhaoshenti",textAlign:"left",textBaseline:"top",color:"rgba(255, 255, 255, 0.8)"},u=r&&Array.isArray(r)?"地点："+r.map((function(e){return e&&e.cinemaName})).join("、"):"",m=o-196,f=32*this.getTextRowArr(u,m+2*u.length,22).length,p={drawType:"text",text:u,x:196,y:n+=52,zIndex:9,fontSize:22,lineHeight:32,fontFamily:"YOUSHEhaoshenti",textAlign:"left",textBaseline:"top",color:"rgba(255, 255, 255, 0.4)",containerWidth:m},y={drawType:"rect",x:30,y:x,zIndex:7,height:(n+=f+30)-x,width:o,borderRadius:16,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(0, 0, 0, 0.2)"},{position:.98,color:"rgba(0, 0, 0, 0.2)"}],startX:30,startY:x,endX:30+o,endY:x}}};return x=n+40,{qrCodeImgArr:[h],qrCodeRectArr:[y,d],qrCodeTextArr:[g,c,p]}},getBoxDrawData:function(){var t=this.createBoxHeaderInfoArr(),r=t.headerImgArr,i=void 0===r?[]:r,a=t.headerTextArr,o=void 0===a?[]:a,n=this.createBoxContentInfoArr(),d=n.contentRectArr,h=void 0===d?[]:d,g=n.contentImgArr,s=void 0===g?[]:g,c=n.contentTextArr,u=void 0===c?[]:c,m=this.createBoxQRCodeArr(),f=m.qrCodeImgArr,p=void 0===f?[]:f,y=m.qrCodeRectArr,w=void 0===y?[]:y,I=m.qrCodeTextArr,A=void 0===I?[]:I,T=this.createBoxBgInfoArr(x),b=T.bgImgArr,v=T.bgRectArr;return{width:l,height:x,imgArr:[].concat(e(i),e(b),e(s),e(p)),rectArr:[].concat(e(v),e(h),e(w)),circleArr:[],textArr:[].concat(e(o),e(u),e(A)),lineArr:[],shapeArr:[]}},getShareConfig:function(){var e,t=(this.data.shareData||{}).shareType;return this.canvasContext=wx.createCanvasContext("shareImageCanvas"),e=3===t?this.getBoxDrawData():this.getBaseDrawData(),r({},c,{drawData:e})},downloadImg:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.downloadPromise(e);case 2:i=t.sent,wx.hideLoading(),r.setData({shareUrl:e,localImg:i});case 5:case"end":return t.stop()}}),t,r)})))()},downloadPromise:function(e){return new Promise((function(t,r){/^((http|wxfile):\/\/tmp)/.test(e)?t(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t(e.tempFilePath)},fail:function(e){r(e)}})}))},checkSetting:function(e){wx.getSetting({success:function(t){t&&"getSetting:ok"===t.errMsg&&(!1===t.authSetting["scope.writePhotosAlbum"]?wx.showModal({content:"检测到您未打开微信图片保存授权。开启授权，即可保存图片。",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){}})}}):e())}})},saveImage:function(){var e=this;this.checkSetting(t(regeneratorRuntime.mark((function t(){var r,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"正在保存图片...",mask:!0}),r=e.data.shareUrl,t.next=4,e.downloadPromise(r);case 4:i=t.sent,wx.authorize({scope:"scope.writePhotosAlbum",success:function(){s.saveImageToPhotosAlbum({filePath:i,success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！")},fail:function(e){wx.hideLoading()}})},fail:function(e){wx.hideLoading()}});case 6:case"end":return t.stop()}}),t,e)}))))},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"开启相册权限即可完成图片保存",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去开启",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},gotoDetail:function(){var e=this.options.orderId;s.goto("/pages/xuanfa/celebrity/order-detail?orderId="+e)},finishLoading:function(){wx.hideLoading()},loadFailed:function(){this.toast("图片加载失败，请稍后尝试"),wx.hideLoading()},gotoEditPoster:function(){var e=(this.data.shareData||{}).movieId,t=this.options.orderId,r=this;wx.navigateTo({url:"/pages/xuanfa/celebrity/edit-poster?movieId="+e+"&orderId="+t,events:{updateUserInfo:function(){setTimeout((function(){wx.showLoading({title:"正在生成分享图",mask:!0})}),500),r.initData()}}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-share.js'});require("pages/xuanfa/celebrity/order-share.js");$gwx42_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_7 || [];
function gz$gwx42_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'background-color: '],[[2,'?:'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'backgroundColor']],[1,'#fff']]])
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigator']],[3,'backImageColor']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigator']],[3,'backImageColor']]])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigator']],[3,'navigationBgColor']])
Z([[6],[[7],[3,'navigator']],[3,'navigationText']])
Z([[6],[[7],[3,'navigator']],[3,'navigationTextStyle']])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'qrcode-ticket-cell'])
Z([[2,'==='],[[6],[[7],[3,'order']],[3,'collectStatus']],[1,1]])
Z([[6],[[7],[3,'order']],[3,'ticketCodes']])
Z([3,'onShow'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_7=true;
var x=['./pages/xuanfa/celebrity/order-ticket.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_7_1()
var f3E=e_[x[0]].j
var c4E=_n('view')
_rz(z,c4E,'style',0,e,s,gg)
var o6E=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',1,'id',1,'navBgColor',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(c4E,o6E)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,6,e,s,gg)){h5E.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',7,e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,8,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,9,e,s,gg)){l9E.wxVkey=1
}
o8E.wxXCkey=1
l9E.wxXCkey=1
_(h5E,c7E)
}
h5E.wxXCkey=1
_(r,c4E)
var a0E=_mz(z,'exception',['bindrefresh',10,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,a0E)
_ic(x[1],e_,x[0],e,s,r,gg);
f3E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/celebrity/order-ticket.wxml'] = [$gwx42_XC_7, './pages/xuanfa/celebrity/order-ticket.wxml'];else __wxAppCode__['pages/xuanfa/celebrity/order-ticket.wxml'] = $gwx42_XC_7( './pages/xuanfa/celebrity/order-ticket.wxml' );
	;__wxRoute = "pages/xuanfa/celebrity/order-ticket";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/celebrity/order-ticket.js";define("pages/xuanfa/celebrity/order-ticket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t=require("../../../scripts/utils"),o=require("../_celebrity"),a=require("../_utils"),i=getApp();i.MoviePage({val_cid:"",data:{navigator:{navigationText:"我领的票",navigationTextStyle:"font-family: PingFangSC-Regular;font-size: 32rpx;color: #FFFFFF;line-height: 48rpx;",navigationBgColor:"#fff",backImageColor:"#fff"},cinema:{},movie:{},order:{},exception:{type:0},topCircleColor:"",loading:!0,notices:["观影须知","请提前到达影院现场，通过影院自助取票机完成取票。","若取票过程中遇到无法取票等其他问题，可联系影院工作人员进行处理。","您通过影人云包场领取的电影票不支持退票、改签等服务。","如遇其他问题，请联系猫眼客服电话：1010-5335。"]},onLoad:function(e){this.options=e},onShow:function(){var e=this;i.checkLogin({success:function(){e.fetchOrderDetail()}})},setPageBackgroundColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"#fff";wx.setBackgroundColor({backgroundColorTop:e})},setPageRelationColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";e?(this.setPageBackgroundColor(e),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:e})):(this.setPageBackgroundColor(),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"}))},fetchOrderDetail:function(){var i=this;wx.showLoading({title:"正在加载",mask:!0}),(0,o.getTicketDetail)(this.options.id).then((function(o){var n=o||{},r=n.success,c=n.data;if(r){var l=i.data.navigator,s=c||{},g=s.showRemainingTime,m=(s.movieInfo||{}).backgroundColor,f="",u=i.getMovieInfo(c),v=i.getCinemaInfo(c),d=i.getOrderInfo(c);g>0&&(f=i.formatCountdownTime(g)),i.setData({movie:u,cinema:v,order:d,remainTicketText:f,showRemainingTime:g,topCircleColor:(0,a.blendColors)((0,t.hexToRgba)(m),"rgba(0, 0, 0, 0.2)"),navigator:e({},l,{navigationText:i.getNavigationText(f),navigationBgColor:m}),exception:{type:0},loading:!1},(function(){i.updatePayTime(),i.viewReport()})),i.setPageRelationColor(m)}else i.setData({exception:{type:2},loading:!1}),i.setPageRelationColor(),i.reportError({message:"影人云包场 - 取票码详情页 - 取票码接口数据返回false"})})).catch((function(e){i.setData({exception:{type:2},loading:!1}),i.setPageRelationColor(),i.reportError({message:"影人云包场 - 取票码详情页 - 取票码数据获取失败",err:e})})).finally((function(){wx.hideLoading()}))},getNavigationText:function(e){return e?e+"后开场":"我领的票"},isToday:function(e){var t=new Date;return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()},getMovieInfo:function(o){var a=o||{},n=a.movieInfo,r=void 0===n?{}:n,c=a.showTicketType,l=a.showLanguage,s=a.showStartTime,g=a.showEndTime;return e({},r,{movieImage:i.img(r.movieImage,124,168),version:c,language:l,showStartTime:s,showEndTime:g,showDateDesc:(this.isToday(new Date(s))?"今天 ":"")+(0,t.formatDate)(s,"MM-dd"),showStartTimeDesc:(0,t.formatDate)(s,"hh:mm"),showEndTimeDesc:(0,t.formatDate)(g,"hh:mm")})},getCinemaInfo:function(t){var o=t||{},a=o.cinema,i=void 0===a?{}:a,n=o.hallName;return e({},i,{lng:i.lon,hallName:n})},getOrderInfo:function(t){var o=t||{},a=o.nickName,i=o.collectStatus,n=o.seats,r=o.count,c=o.ticket;return e({nickName:a,collectStatus:i,count:1,seats:n,tips:"成功抢到"+(r||1)+"张"+(a?"「"+a+"」送出的":"")+"影人云包场电影票"},void 0===c?{}:c)},formatCountdownTime:function(e){var t=Math.floor(e/3600),o=Math.floor(e%3600/60);return(t?t+"小时":"")+(o?o+"分钟":"")},updatePayTime:function(){var t=this;this.clearTimerInterval();var o=0,a=this.data,i=a.remainTicketText,n=a.showRemainingTime,r=a.navigator;"number"==typeof n&&(this.timer=setInterval((function(){o=0,n>0?(n-=1,i=t.formatCountdownTime(n),o++):(i="",t.fetchOrderDetail()),t.setData({showRemainingTime:n,remainTicketText:i,navigator:e({},r,{navigationText:t.getNavigationText(i)})}),o||t.clearTimerInterval()}),1e3))},goBackPage:function(){wx.navigateBack()},onTapMap:function(){var e=this.data.cinema;wx.openLocation({name:e.name,latitude:Number(e.lat),longitude:Number(e.lng),address:e.address})},onTapPhone:function(){var e=this.data.cinema,t=((void 0===e?{}:e)||{}).telephone;t?wx.makePhoneCall({phoneNumber:t}):this.toast("暂无电话~")},onTapCinema:function(){var e="/pages/cinemasub/cinema?cinemaId="+this.data.cinema.cinemaId;wx.navigateTo({url:e})},onTapMovie:function(){var e=this.data.movie,t="/pages/movie/movie?movieId="+(void 0===e?{}:e).movieId;wx.navigateTo({url:t})},clearTimerInterval:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},onHide:function(){this.clearTimerInterval()},onUnload:function(){this.clearTimerInterval()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/celebrity/order-ticket.js'});require("pages/xuanfa/celebrity/order-ticket.js");$gwx42_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_8 || [];
function gz$gwx42_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'!'],[[7],[3,'isCouponInfoLoading']]])
Z([a,[3,'chartered '],[[2,'?:'],[[7],[3,'isViewingApply']],[1,'viewing-apply'],[1,'']]])
Z([a,[3,'background: '],[[7],[3,'backgroundColor']]])
Z([[2,'!'],[[7],[3,'backgroundImageUrl']]])
Z([[7],[3,'marqueeShowStatus']])
Z([[2,'||'],[[7],[3,'activityCode']],[1,'']])
Z([[2,'||'],[[7],[3,'marqueeBackgroundColor']],[1,'']])
Z([[2,'||'],[[7],[3,'orderId']],[1,'']])
Z([[2,'||'],[[7],[3,'marqueeTextColor']],[1,'']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showAvatar',[[7],[3,'showAvatar']]],[[8],'avatar',[[7],[3,'avatar']]]],[[8],'celebrityUrl',[[7],[3,'celebrityUrl']]]],[[8],'nickNameStringArr',[[7],[3,'nickNameStringArr']]]],[[8],'message',[[7],[3,'message']]]],[[8],'nickNameStyle',[[7],[3,'nickNameStyle']]]],[[8],'detailTextColor',[[7],[3,'detailTextColor']]]],[[8],'getStringByteLength',[[7],[3,'getStringByteLength']]]])
Z([3,'sender-info'])
Z([3,'coupon-info'])
Z([[7],[3,'isCharteredApply']])
Z(z[0])
Z([[7],[3,'countDownParams']])
Z([[2,'!'],[[7],[3,'isViewingApply']]])
Z([[7],[3,'isShowCoupon']])
Z([[9],[[9],[[8],'isShowCoupon',[[7],[3,'isShowCoupon']]],[[8],'movie',[[7],[3,'movie']]]],[[8],'reportStatus',[[7],[3,'reportStatus']]]])
Z([3,'movie-info'])
Z(z[16])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'COUPON_STATUS']],[1,'SUCCESS']]])
Z([[2,'==='],[[6],[[7],[3,'useAreaSetting']],[3,'type']],[[6],[[7],[3,'USE_AREA_TYPES']],[3,'CITIES']]])
Z([[2,'==='],[[6],[[7],[3,'useAreaSetting']],[3,'type']],[[6],[[7],[3,'USE_AREA_TYPES']],[3,'CINEMAS']]])
Z([[7],[3,'isShowApplication']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'activityType']],[[6],[[7],[3,'ACTIVITY_TYPE']],[3,'VIEWING']]],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'COUPON_STATUS']],[3,'APPLY_SUCCESS']]]])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_8=true;
var x=['./pages/xuanfa/chartered/index.wxml','../component/movie-info/_index.wxml','../component/sender-info/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_8_1()
var eBF=e_[x[0]].i
var bCF=e_[x[0]].j
_ai(eBF,x[1],e_,x[0],1,1)
_ai(eBF,x[2],e_,x[0],1,52)
var xEF=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,xEF)
var oDF=_v()
_(r,oDF)
if(_oz(z,4,e,s,gg)){oDF.wxVkey=1
var oFF=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,7,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,8,e,s,gg)){cHF.wxVkey=1
var aNF=_mz(z,'receive-list',['activityCode',9,'bgColor',1,'orderId',2,'textColor',3],[],e,s,gg)
_(cHF,aNF)
}
var tOF=_v()
_(oFF,tOF)
var ePF=_oz(z,14,e,s,gg)
var bQF=_gd(x[0],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[0],1,843)
var xSF=_n('view')
_rz(z,xSF,'class',15,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,16,e,s,gg)){oTF.wxVkey=1
var oXF=_mz(z,'count-down',['bind:callback',17,'params',1],[],e,s,gg)
_(oTF,oXF)
}
else if(_oz(z,19,e,s,gg)){oTF.wxVkey=2
}
var fUF=_v()
_(xSF,fUF)
if(_oz(z,20,e,s,gg)){fUF.wxVkey=1
}
var cYF=_v()
_(xSF,cYF)
var oZF=_oz(z,22,e,s,gg)
var l1F=_gd(x[0],oZF,e_,d_)
if(l1F){
var a2F=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cYF.wxXCkey=3
l1F(a2F,a2F,cYF,gg)
gg.f=cur_globalf
}
else _w(oZF,x[0],1,2673)
var cVF=_v()
_(xSF,cVF)
if(_oz(z,23,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(xSF,hWF)
if(_oz(z,24,e,s,gg)){hWF.wxVkey=1
}
oTF.wxXCkey=1
oTF.wxXCkey=3
fUF.wxXCkey=1
cVF.wxXCkey=1
hWF.wxXCkey=1
_(oFF,xSF)
var hIF=_v()
_(oFF,hIF)
if(_oz(z,25,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(oFF,oJF)
if(_oz(z,26,e,s,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(oFF,cKF)
if(_oz(z,27,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oFF,oLF)
if(_oz(z,28,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(oFF,lMF)
if(_oz(z,29,e,s,gg)){lMF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
cHF.wxXCkey=3
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
_(oDF,oFF)
}
_ic(x[3],e_,x[0],e,s,r,gg);
oDF.wxXCkey=1
oDF.wxXCkey=3
eBF.pop()
eBF.pop()
bCF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/chartered/index.wxml'] = [$gwx42_XC_8, './pages/xuanfa/chartered/index.wxml'];else __wxAppCode__['pages/xuanfa/chartered/index.wxml'] = $gwx42_XC_8( './pages/xuanfa/chartered/index.wxml' );
	;__wxRoute = "pages/xuanfa/chartered/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/chartered/index.js";define("pages/xuanfa/chartered/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(i,o){try{var a=t[i](o),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,i=!1,o=void 0;try{for(var a,s=e[Symbol.iterator]();!(n=(a=s.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){i=!0,o=e}finally{try{!n&&s.return&&s.return()}finally{if(i)throw o}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=require("../constant/_coupon"),a=t(require("../../../scripts/date2")),s=t(require("../../../scripts/md5")),u=e(require("../../../scripts/utils")),c=e(require("../_shared")),p=require("../_cloud-cinema"),d=require("../../../scripts/shorturl"),l=getApp();l.MoviePage({val_cid:"c_movie_rj09vmsi",data:{COUPON_STATUS:o.COUPON_STATUS,STATUS_TIP:o.STATUS_TIP,ACTIVITY_TYPE:o.ACTIVITY_TYPE,REPORT_STATUS:o.REPORT_STATUS,status:o.COUPON_STATUS.OVER_APPLY,avatar:l.img(o.DEFAULT_AVATAR,110,110),confirmingTag:l.img(o.CONFIRMING_TAG,120,104),movieBg:l.img(o.MOVIE_BG,600,300),successTag:l.img(o.SUCCESS_TAG,120,104),failTag:l.img(o.FAIL_TAG,120,104),arrowImg:l.img(o.ARROW_IMG),COMMON_BG:o.COMMON_BG,ARROW_RIGHT_RED:o.ARROW_RIGHT_RED,isShowApplication:!1,isCouponInfoLoading:!0,backgroundColor:o.DEFAULT_BG_COLOR,remarksInput:"",movie:{},ticket:{},countDownParams:{},exception:{type:0},loading:!0,userInput:{province:[]},locateCity:l.$location&&l.$location.city&&l.$location.city.nm||"",USE_AREA_TYPES:o.USE_AREA_TYPES,USE_AREA_TYPE_DESC:o.USE_AREA_TYPE_DESC},onLoad:function(e){var t=this;return r(regeneratorRuntime.mark((function r(){var n,i,o;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.c){r.next=11;break}return r.next=3,(0,d.dbShort2long)(e.c);case 3:if(n=r.sent,!(i=n.longurl?u.parseQuery(n.longurl):"")||!i.redirect){r.next=10;break}return o=decodeURIComponent(i.redirect),r.abrupt("return",l.goto({url:o}));case 10:Object.assign(e,i);case 11:t.opts=e,t.options.activity_id=e.activityCode,t.setData({orderId:e.orderId,activityCode:e.activityCode}),t.initData();case 15:case"end":return r.stop()}}),r,t)})))()},initData:function(){var e=this;l.checkLogin({success:function(){e.getCoupon()}})},getUserName:function(){var e=this;return r(regeneratorRuntime.mark((function t(){var r,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.userInput,t.next=3,c.getUserNickName();case 3:n=t.sent,r.nickName=n,e.setData({userInput:r,isShowModal:!1});case 6:case"end":return t.stop()}}),t,e)})))()},getCoupon:function(){var e=this,t=this.opts||{},n=t.orderId,i=t.activityCode,s=(l.$user||{}).token;this.loading(!0),l.request().get("/api/envelope/apply.json").host("promotion").query({orderId:n,activityCode:i}).header({"content-type":"application/x-www-form-urlencoded",token:s}).end().then(function(){var t=r(regeneratorRuntime.mark((function t(r){var s,d,g,T,f,m,h,v,S,A,_,C,I,y,E,b,O,P,U,w,R,k,N,x,D,Y,L,M,G,V,q,W,B,F,j,H,$,J,K,Q,z;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=r.body||{},d=s.success,g=s.code,T=s.data,!d||!T){t.next=44;break}if(f=T.avatar,m=void 0===f?o.DEFAULT_AVATAR:f,h=T.showAvatar,v=T.nickName,S=void 0===v?o.DEFAULT_NICKNAME:v,A=T.celebrityUrl,_=T.movie,C=T.ticket,I=T.status,y=T.statusDesc,E=T.statusSubDesc,b=T.backgroundColor,O=T.activityType,P=T.contents,U=T.useAreaSetting,w=T.marqueeShowStatus,R=T.receivePageConfig,N=(k=void 0===R?{}:R).backgroundImageUrl,x=k.showNicknameColor,D=k.detailTextColor,Y=k.marqueeBackgroundColor,L=k.marqueeTextColor,O!==o.ACTIVITY_TYPE.VIEWING||I!==o.COUPON_STATUS.BOUGHT){t.next=7;break}return wx.redirectTo({url:"/pages/xuanfa/chartered/uploadCommentImg?orderId="+n+"&activityCode="+i}),t.abrupt("return");case 7:if(M="",G="",V=(O===o.ACTIVITY_TYPE.CHARTERED||O===o.ACTIVITY_TYPE.PRE)&&I===o.COUPON_STATUS.CAN_APPLY,q=O===o.ACTIVITY_TYPE.VIEWING&&I===o.COUPON_STATUS.CAN_APPLY,W=[o.COUPON_STATUS.CAN_APPLY,o.COUPON_STATUS.SUCCESS,o.COUPON_STATUS.APPLY_SUCCESS].indexOf(I)>-1,M=O===o.ACTIVITY_TYPE.VIEWING?o.COUPON_MESSAGE.VIEWING:I===o.COUPON_STATUS.SUCCESS?o.COUPON_MESSAGE.CHARTERED_SUCCESS:o.COUPON_MESSAGE.CHARTERED_DEFAULT,!_){t.next=18;break}if(_.imageUrl&&(_.imageUrl=l.img(_.imageUrl,{w:160,h:228,l:0})),!_.movieId){t.next=18;break}return t.next=18,(0,p.fetchPreviewVideo)(_.movieId).then((function(e){e&&e.img&&(_.trailerPoster=l.img(e.img,{w:420,h:228,l:0}))})).catch((function(t){e.reportError(t)}));case 18:for(B=(O===o.ACTIVITY_TYPE.VIEWING?"活动":"领券")+"截止日期 "+(0,a.default)(C&&C.drawEndTime||"").toString("yyyy-MM-dd HH:mm:ss"),F=o.NICKNAME_DEFAULT_STYLE,x&&(F=/gradient/.test(x)?"background-image: "+x+"; -webkit-background-clip: text; -webkit-text-fill-color: transparent;":"color: "+x),j=[],H=!0,$=!1,J=void 0,t.prev=25,K=c.formatByByte(S,28)[Symbol.iterator]();!(H=(Q=K.next()).done);H=!0)z=Q.value,j.push({content:z,isText:u.getStringByteLength(z)<=2});t.next=33;break;case 29:t.prev=29,t.t0=t.catch(25),$=!0,J=t.t0;case 33:t.prev=33,t.prev=34,!H&&K.return&&K.return();case 36:if(t.prev=36,!$){t.next=39;break}throw J;case 39:return t.finish(36);case 40:return t.finish(33);case 41:e.setData({showAvatar:h,nickNameStringArr:j,avatar:l.img(m,{w:96,h:96,l:0}),celebrityUrl:A?l.img(A,{w:96,h:96,l:0}):"",message:M,isCharteredApply:V,isViewingApply:q,isShowCoupon:W,movie:_||{},ticket:C||{},drawEndTime:B,status:I||o.COUPON_STATUS.OVER_APPLY,statusDesc:y||"参与人数过多",statusSubDesc:E,STATUS_TIP:o.STATUS_TIP,reportStatus:o.REPORT_STATUS.CONFIRM[I],backgroundColor:N?null:b||o.DEFAULT_BG_COLOR,countDownParams:{key:"draw-end-time",endTime:C&&C.drawEndTime,showHour:!0,charteredStyle:!0},couponInfoClass:G,exception:{type:0},activityType:O,contents:P,marqueeShowStatus:w,useAreaSetting:U||{},backgroundImageUrl:N,marqueeBackgroundColor:Y,marqueeTextColor:L,detailTextColor:D,nickNameStyle:F}),t.next=45;break;case 44:13000002===g?(l.logout(),e.reportError({message:"云包场申请领取 登录已过期",res:r,opts:e.opts})):e.reportError({message:"云包场申请领取 apply.json 券信息为空",res:r,opts:e.opts});case 45:e.loading(!1),e.setData({isCouponInfoLoading:!1});case 47:case"end":return t.stop()}}),t,e,[[25,29,33,41],[34,,36,40]])})));return function(e){return t.apply(this,arguments)}}()).catch((function(t){e.loading(!1),e.toast("网络请求出错，请稍后重试"),e.setInitStatus(t),e.reportError({message:"云包场申请领取 apply.json 接口异常",err:t,opts:e.opts}),e.setData({isCouponInfoLoading:!1})}))},toggleWish:function(){var e=this;return r(regeneratorRuntime.mark((function t(){var r,n,i,o,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.movie,n=r.isWantSee,i=r.movieId,o=n?"delete":"post",t.next=5,c.toggleWish(o,i).catch((function(t){e.toast("系统繁忙, 请稍后重试～"),e.reportError(t)}));case 5:t.sent&&(a=n?"已取消想看":"已标记想看",r.isWantSee=!n,e.setData({movie:r}),e.toast(a));case 7:case"end":return t.stop()}}),t,e)})))()},showApplication:function(){this.setData({isShowApplication:!0})},closeApplication:function(){this.setData({isShowApplication:!1})},onRemarksInput:function(e){this.setData({remarksInput:e.detail.value})},onUserInput:function(e){var t=this.data.userInput;t[e.target.id]=e.detail.value,this.setData({userInput:t})},byteLength:function(e){var t=0;if(e.length<=0)return t;for(var r=0;r<e.length;r++)t+=e.charCodeAt(r)>255?2:1;return t},submitApply:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],r=this.data,a=r.activityType,c=r.remarksInput,p=r.userInput,d=r.locateCity,g=p.phone,T=p.gender,f=p.birth,m=p.province,h=p.nickName,v=this.byteLength(c);if(a===o.ACTIVITY_TYPE.CHARTERED||a===o.ACTIVITY_TYPE.PRE)if(!0!==t){if(v<=0)return void this.toast("请填写信息");if(v>20)return void this.toast("备注内容不能超过10个字")}else c="";else if(a===o.ACTIVITY_TYPE.VIEWING){if(this.stats("b_moviepro_gwaxrhqm_mc"),!g||11!==g.length||!Number(g))return void this.toast("请输入11位手机号");if(!(g&&T&&f&&(m.length>1||d)&&h))return void this.toast("请输入信息后提交申请")}this.subscribeMessage(),l.checkLogin({success:function(){var t=e.opts||{},r=t.orderId,o=void 0===r?0:r,g=t.activityCode,T=void 0===g?"":g,f=l||{},h=f.$location,v=void 0===h?{}:h,S=f.$user,A=void 0===S?{}:S,_=f.$systemInfo,C=void 0===_?{}:_,I=A||{},y=I.token,E=void 0===y?"":y,b=I.openId,O=void 0===b?"":b,P=v||{},U=P.city,w=void 0===U?{}:U,R=P.latitude,k=P.longitude,N=C&&C.platform;"ios"!==N&&"android"!==N&&(N="other"),l.riskWrapper((function(t){var r=i(t,3),g=(r[0],r[1]),f=r[2],h=parseInt(Date.now()/1e3),v={clientType:N,time_stamp:h,version:l.version,appletsFingerprint:JSON.stringify(f),deviceInfoByQQ:JSON.stringify(g),sign:(0,s.default)(u.stringConcat(JSON.stringify(g),O,E,h,o))};w.id&&(v.cityId=w.id),(R||k)&&(v.location=JSON.stringify({longitude:k,latitude:R})),m=m&&m.length>1?m[1]:d+"市",l.request().post("/api/envelope/register.json").host("promotion").query(n({orderId:o,activityCode:T,message:c,activityType:a},p,{province:m})).header({token:E,uuid:l.$uuid,openId:O}).send(v).end().then((function(t){t&&t.body&&t.body.success?(e.setData({isShowApplication:!1}),e.toast("申请成功!"),e.getCoupon()):t&&t.body&&t.body.errMsg?e.toast(t.body.errMsg):e.toast("申请失败,请稍后再试!")})).catch((function(t){e.toast("申请失败,请稍后再试!"),e.reportError(t)}))}))}})},submitEmpty:function(){var e=this;this.subscribeMessage(),this.setData({remarksInput:""},(function(){return e.submitApply(!0)}))},subscribeMessage:function(){var e=this;return r(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"xuanfa_chartered",scene:"operational",biz:"other",isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:"always"!==(r=t.t0).type||r.allAccept||e.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1);case 7:case"end":return t.stop()}}),t,e)})))()},copyCode:function(){this.stats("b_moviepro_qelrflug_mc"),wx.setClipboardData({data:"猫眼观影团"})},setInitStatus:function(e){e&&this.setData({exception:{type:2}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/chartered/index.js'});require("pages/xuanfa/chartered/index.js");$gwx42_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_9 || [];
function gz$gwx42_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z([3,'upload'])
Z([[2,'!'],[[7],[3,'isUploaded']]])
Z([[7],[3,'uploadType']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[7],[3,'isPreview']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_9=true;
var x=['./pages/xuanfa/chartered/uploadCommentImg.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_9_1()
var e4F=e_[x[0]].j
var o6F=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,o6F)
var b5F=_v()
_(r,b5F)
if(_oz(z,4,e,s,gg)){b5F.wxVkey=1
var x7F=_n('view')
_rz(z,x7F,'class',5,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,6,e,s,gg)){o8F.wxVkey=1
var c0F=_v()
_(o8F,c0F)
var hAG=function(cCG,oBG,oDG,gg){
var aFG=_v()
_(oDG,aFG)
if(_oz(z,9,cCG,oBG,gg)){aFG.wxVkey=1
}
aFG.wxXCkey=1
return oDG
}
c0F.wxXCkey=2
_2z(z,7,hAG,e,s,gg,c0F,'item','index','index')
}
else{o8F.wxVkey=2
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,10,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(b5F,x7F)
}
_ic(x[1],e_,x[0],e,s,r,gg);
b5F.wxXCkey=1
e4F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/chartered/uploadCommentImg.wxml'] = [$gwx42_XC_9, './pages/xuanfa/chartered/uploadCommentImg.wxml'];else __wxAppCode__['pages/xuanfa/chartered/uploadCommentImg.wxml'] = $gwx42_XC_9( './pages/xuanfa/chartered/uploadCommentImg.wxml' );
	;__wxRoute = "pages/xuanfa/chartered/uploadCommentImg";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/chartered/uploadCommentImg.js";define("pages/xuanfa/chartered/uploadCommentImg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},t=getApp();t.MoviePage({data:{commentImg:[],isLoading:!0,exception:{type:0},uploadType:[{},{name:"猫眼"},{name:"打卡图"},{name:"朋友圈"},{name:"豆瓣"},{name:"微博"},{name:"其他"}]},onLoad:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function o(r,a){try{var i=t[r](a),c=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(c).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function n(){return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.opts=e,t.getCommentImg(),n.next=4,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(e){t.reportError(e)}));case 4:t._uploadImage=n.sent;case 5:case"end":return n.stop()}}),n,t)})))()},promisify:function(t){return function(n){for(var o=arguments.length,r=Array(o>1?o-1:0),a=1;a<o;a++)r[a-1]=arguments[a];return new Promise((function(o,a){t.apply(void 0,[e({},n,{success:o,fail:a})].concat(r))}))}},getCommentImg:function(){var e=this;t.checkLogin({success:function(){var n=(t.$user||{}).token,o=e.opts||{},r=o.orderId,a=o.activityCode;e.loading(!0),t.request().get("/api/receive/getCommentImage.json").host("promotion").query({orderId:r,activityCode:a}).header({"content-type":"application/x-www-form-urlencoded",token:n}).end().then((function(n){if(e.loading(!1),!(n&&n.body&&n.body.data))throw new Error("api/receive/getCommentImage.json 观影团获取上传截图信息失败！");var o=n.body.data,r=o.movie,a=void 0===r?{}:r,i=o.imageList,c=void 0===i?{}:i,s=Boolean(c&&c.length),m=[],u=[];if(c){var g=e.promisify(wx.getImageInfo);Promise.all(c.map((function(e){return g({src:e.cloudImageUrl.includes("https")?e.cloudImageUrl:e.cloudImageUrl.replace("http","https")})}))).then((function(t){c.forEach((function(e,n){u.push({channelId:e.channelId,url:e.cloudImageUrl,imgHeight:330*t[n].height/t[n].width})})),e.setData({commentImgInfo:u},(function(){return e.queueImg()}))})),c.forEach((function(e,t){m[e.channelId]=e.cloudImageUrl}))}var d=s?"2":"1",h=s?"已上传":"未上传";e.stats("pageView","",{custom:{tab_id:d,tab_name:h}},"c_moviepro_z2elm5rs"),a&&a.imageUrl&&(a.imageUrl=t.img(a.imageUrl,65,92)),e.setData({isLoading:!1,movie:a||{},imageList:c||[],isUploaded:s,commentImg:m})})).catch((function(t){e.loading(!1),e.toast("网络请求出错，请稍后重试"),e.setInitStatus(t),e.reportError(t)}))}})},queueImg:function(){var e=this.data.commentImgInfo,t=e.splice(0,1),n=e.splice(0,1),o=t[0].imgHeight,r=n[0].imgHeight;e.forEach((function(e,a){o<=r?(t.push(e),o+=e.imgHeight):(n.push(e),r+=e.imgHeight)})),this.setData({commentImgPosterLeft:t,commentImgPosterRight:n,commentImgInfo:[]})},chooseImage:function(e){var t=this;wx.chooseImage({count:1,sizeType:["compressed"],success:function(n){var o=n.tempFiles;if(o&&o.length>=1){if(o[0].size/1024/1024>5)return void t.toast("请上传小于5M的图片!");t._uploadImage(o[0].path).then((function(n){if(!/^http/.test(n))throw new Error("选择图片失败!");var o=t.data.commentImg;o[e.currentTarget.dataset.channel]=n,t.setData({commentImg:o})})).catch((function(e){t.reportError(e)}))}}})},saveCommentImg:function(){var e=this,n=this.data,o=n.commentImg,r=n.isUploaded,a=n.uploadType,i=n.imageList,c=void 0===i?[]:i,s=r?"b_moviepro_e6spmsua_mc":"b_moviepro_a7xh7yra_mc";this.stats(s),o[1]&&o[2]?t.checkLogin({success:function(){var n=(t.$user||{}).token,r=e.opts||{},i=r.orderId,s=r.activityCode,m=[];a.forEach((function(e,t){var n=void 0;c.forEach((function(e){e.channelId===t&&(n=e.id)})),m.push({url:o[t],channelId:t,id:n})})),t.request().post("/api/receive/saveCommentImageV2.json").host("promotion").header({"content-type":"application/json"}).send({orderId:i,activityCode:s,image:m.filter((function(e){return e.url||e.id}))}).header({token:n}).end().then((function(t){if(!(t&&t.body&&t.body.success))throw new Error("/api/receive/saveCommentImage.json 观影团上传截图信息失败!");e.toast("上传成功!"),e.getCommentImg()})).catch((function(t){e.toast("网络请求出错，请稍后重试"),e.reportError(t)}))}}):this.toast("请先选择图片!")},setInitStatus:function(e){e&&this.setData({exception:{type:2}})},previewImage:function(e){this.setData({url:e.currentTarget.dataset.url,isPreview:e.currentTarget.dataset.show,previewChannel:e.currentTarget.dataset.channel})},deletePic:function(e){var t=this.data.commentImg;t.splice(e.currentTarget.dataset.channel,1,""),this.setData({commentImg:t,isPreview:!1,url:""})},reUpload:function(){this.setData({isUploaded:!1})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/chartered/uploadCommentImg.js'});require("pages/xuanfa/chartered/uploadCommentImg.js");$gwx42_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_10 || [];
function gz$gwx42_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container scroll-view-stats'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'cinemaList']])
Z(z[1])
Z([[2,'&&'],[[7],[3,'cinemaList']],[[6],[[7],[3,'cinemaList']],[3,'length']]])
Z([3,'closeSelectDialog'])
Z([3,'deleteSelected'])
Z([[7],[3,'selectCinemaList']])
Z([[7],[3,'showSelectDialog']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_10=true;
var x=['./pages/xuanfa/cloud-cinema/cinema-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_10_1()
var eHG=e_[x[0]].j
var bIG=_n('view')
_rz(z,bIG,'class',0,e,s,gg)
var oJG=_v()
_(bIG,oJG)
var xKG=function(fMG,oLG,cNG,gg){
var oPG=_v()
_(cNG,oPG)
if(_oz(z,5,fMG,oLG,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
return cNG
}
oJG.wxXCkey=2
_2z(z,3,xKG,e,s,gg,oJG,'item','index','index')
var cQG=_mz(z,'selected-cinema',['isBottomHeight',-1,'isEdit',-1,'bind:closeSelectDialog',6,'bind:deleteSelected',1,'cinemas',2,'isShow',3],[],e,s,gg)
_(bIG,cQG)
_(r,bIG)
_ic(x[1],e_,x[0],e,s,r,gg);
eHG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/cinema-list.wxml'] = [$gwx42_XC_10, './pages/xuanfa/cloud-cinema/cinema-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/cinema-list.wxml'] = $gwx42_XC_10( './pages/xuanfa/cloud-cinema/cinema-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/cinema-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/cinema-list.js";define("pages/xuanfa/cloud-cinema/cinema-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../constant/_image"),e=require("../_cloud-cinema"),i=require("../../../scripts/utils"),a=getApp();a.MoviePage({val_cid:"c_movie_4dskt2n1",data:{checkedIcon:t.checkedIcon,uncheckedIcon:t.uncheckedIcon,cinemaList:[],keyword:"",city:{},hasMore:!0,selectCinemaList:[],showSelectDialog:!1},onLoad:function(){var t=this;this.getOpenerEventChannel().on("initCinemaList",(function(e){t.setData({selectCinemaList:e.selectedCinemas})}));var e=a.get("cloud-cinema-city")||a.$location.city||{id:1,nm:"北京"};this.setData({city:e}),this.fetchCinemaList(1,e.id),this.getKeyword=(0,i.debounce)(this.getKeyword.bind(this),400)},fetchCinemaList:function(t,i){var a=this;wx.showLoading({title:"正在加载",mask:!0}),(0,e.cinemaList)(t,i).then((function(t){var e=t.cinemas,i=void 0===e?[]:e;return 0===i.length?a.setData({hasMore:!1}):a.data.hasMore||a.setData({hasMore:!0}),i})).then((function(t){var e=a.data.selectCinemaList,i=void 0===e?[]:e;return a.formatCinemaList(t,i)})).then((function(e){wx.hideLoading(),a.setData({cinemaList:1!==t?a.data.cinemaList.concat(e):e,page:t})})).catch((function(t){wx.hideLoading(),a.reportError(t)}))},fetchSearchCinema:function(t,i,a){var n=this;(0,e.searchCinema)(t,i,a).then((function(t){if(t&&t[0]){var e=t[0].list,i=void 0===e?[]:e;return 0===i.length?n.setData({hasMore:!1}):n.data.hasMore||n.setData({hasMore:!0}),i}return[]})).then((function(t){var e=n.data.selectCinemaList,i=void 0===e?[]:e;return n.formatCinemaList(t,i)})).then((function(t){n.setData({cinemaList:t})})).catch((function(t){n.reportError(t)}))},formatCinemaList:function(t){var e=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return t.map((function(t){t.name=t.nm,t.address=t.addr,t.cityName=e.data.city.nm;var a=i.find((function(e){return t.id===e.id}));return t.check=!!a&&a.check,t}))},getKeyword:function(t){var e=this.data.city,i=t.detail.value;this.setData({keyword:i}),i?this.fetchSearchCinema(i,e.id,1):this.fetchCinemaList(1,e.id)},searchWord:function(){var t=this,e=this.data.city,i=void 0;return function(a){i&&clearTimeout(i),i=setTimeout((function(){t.fetchSearchCinema(a,e.id,1)}),400)}},onInputConfirm:function(t){var e=t.detail.value,i=this.data.city;this.setData({keyword:e}),e?this.fetchSearchCinema(e,i.id,1):this.fetchCinemaList(1,i.id)},onReachBottom:function(){var t=this.data,e=t.page,i=t.hasMore,a=t.city,n=t.keyword;i&&(n?this.fetchSearchCinema(n,a.id,1):this.fetchCinemaList(e+1,a.id))},selectCinema:function(t){var e=t.currentTarget.dataset.index,i=this.data,a=i.cinemaList,n=i.selectCinemaList,s=void 0===n?[]:n;if(s.length<10){var c=a[e];c.check=!c.check,a[e]=c,c.check?s.push(c):s=s.filter((function(t){return t.id!==c.id})),this.setData({cinemaList:a,selectCinemaList:s})}},showDialog:function(){var t=this;this.stats("b_movie_vf77ofko_mc");var e=this.data.selectCinemaList;0!==(void 0===e?[]:e).length?this.setData({showSelectDialog:!this.data.showSelectDialog},(function(){t.viewReport()})):wx.showToast({title:"请先添加影院",icon:"none"})},closeSelectDialog:function(){this.setData({showSelectDialog:!1})},deleteSelected:function(t){this.stats("b_movie_5lb2heyf_mc");var e=t.detail.cinema,i=this.data,a=i.cinemaList,n=i.selectCinemaList,s=void 0===n?[]:n;s=s.filter((function(t){return t.id!==e.id})),a=this.formatCinemaList(a,s),this.setData({cinemaList:a,selectCinemaList:s})},submitCinema:function(){this.stats("b_movie_mm6a1xbl_mc");var t=this.data.selectCinemaList,e=void 0===t?[]:t;0!==e.length?(this.getOpenerEventChannel().emit("updateCinemaList",{selectCinemaList:e}),a.goto(-1)):wx.showToast({title:"请先添加影院",icon:"none"})},onShow:function(){var t=a.get("cloud-cinema-city")||{};t.id&&t.id!==this.data.city.id&&(this.setData({city:t}),this.fetchCinemaList(1,t.id))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/cinema-list.js'});require("pages/xuanfa/cloud-cinema/cinema-list.js");$gwx42_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_11 || [];
function gz$gwx42_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-item'])
Z([3,'city-list-page'])
Z([[2,'!'],[[7],[3,'isSearch']]])
Z(z[2])
Z([3,'cityGroup'])
Z([[7],[3,'letterArray']])
Z([3,'index'])
Z([[6],[[7],[3,'cityGroup']],[3,'list']])
Z(z[6])
Z([[9],[[9],[[9],[[8],'city',[[7],[3,'item']]],[[8],'checkedCityMap',[[7],[3,'checkedCityMap']]]],[[8],'checkedIcon',[[7],[3,'checkedIcon']]]],[[8],'uncheckedIcon',[[7],[3,'uncheckedIcon']]]])
Z(z[0])
Z([3,'city-list'])
Z([3,'true'])
Z([3,'height: 100vh'])
Z([[2,'>'],[[6],[[7],[3,'searchedCityList']],[3,'length']],[1,0]])
Z([[7],[3,'searchedCityList']])
Z(z[6])
Z(z[9])
Z(z[0])
Z([3,'closeSelectDialog'])
Z([3,'deleteSelectedCity'])
Z([[7],[3,'checkedCityArr']])
Z([[7],[3,'isShowDialog']])
Z([3,'toggleSelectedCities'])
Z([3,'selected-cities'])
Z([[2,'>'],[[6],[[7],[3,'checkedCityArr']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_11=true;
var x=['./pages/xuanfa/cloud-cinema/city-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["city-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_11_1()
var b=x[0]+':city-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/cloud-cinema/city-list.wxml"],"",1)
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
var z=gz$gwx42_XC_11_1()
var lSG=e_[x[0]].j
var aTG=_n('view')
_rz(z,aTG,'class',1,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,2,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,3,e,s,gg)){eVG.wxVkey=1
var bWG=_v()
_(eVG,bWG)
var oXG=function(oZG,xYG,f1G,gg){
var h3G=_v()
_(f1G,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_v()
_(l7G,t9G)
var e0G=_oz(z,10,o6G,c5G,gg)
var bAH=_gd(x[0],e0G,e_,d_)
if(bAH){
var oBH=_1z(z,9,o6G,c5G,gg) || {}
var cur_globalf=gg.f
t9G.wxXCkey=3
bAH(oBH,oBH,t9G,gg)
gg.f=cur_globalf
}
else _w(e0G,x[0],1,1018)
return l7G
}
h3G.wxXCkey=2
_2z(z,7,o4G,oZG,xYG,gg,h3G,'item','index','index')
return f1G
}
bWG.wxXCkey=2
_2z(z,5,oXG,e,s,gg,bWG,'cityGroup','index','index')
}
else{eVG.wxVkey=2
var xCH=_mz(z,'scroll-view',['class',11,'scrollY',1,'style',2],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,14,e,s,gg)){oDH.wxVkey=1
var fEH=_v()
_(oDH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_v()
_(cIH,lKH)
var aLH=_oz(z,18,oHH,hGH,gg)
var tMH=_gd(x[0],aLH,e_,d_)
if(tMH){
var eNH=_1z(z,17,oHH,hGH,gg) || {}
var cur_globalf=gg.f
lKH.wxXCkey=3
tMH(eNH,eNH,lKH,gg)
gg.f=cur_globalf
}
else _w(aLH,x[0],1,1347)
return cIH
}
fEH.wxXCkey=2
_2z(z,15,cFH,e,s,gg,fEH,'item','index','index')
}
else{oDH.wxVkey=2
}
oDH.wxXCkey=1
_(eVG,xCH)
}
var bOH=_mz(z,'selected-city',['isEdit',-1,'bind:closeSelectDialog',19,'bind:deleteSelectedCity',1,'cities',2,'isShow',3],[],e,s,gg)
_(aTG,bOH)
var oPH=_mz(z,'view',['bind:tap',23,'class',1],[],e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,25,e,s,gg)){xQH.wxVkey=1
}
xQH.wxXCkey=1
_(aTG,oPH)
tUG.wxXCkey=1
eVG.wxXCkey=1
_(r,aTG)
_ic(x[1],e_,x[0],e,s,r,gg);
lSG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/city-list.wxml'] = [$gwx42_XC_11, './pages/xuanfa/cloud-cinema/city-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/city-list.wxml'] = $gwx42_XC_11( './pages/xuanfa/cloud-cinema/city-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/city-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/city-list.js";define("pages/xuanfa/cloud-cinema/city-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/location"),i=(t=e)&&t.__esModule?t:{default:t},a=require("../constant/_image"),c=require("../../../scripts/utils");getApp().MoviePage({val_cid:"c_movie_3vnrjfn4",data:{checkedCityMap:{},checkedCityArr:[],searchIcon:a.searchIcon,checkedIcon:a.checkedIcon,uncheckedIcon:a.uncheckedIcon,upArrowIcon:a.upArrowIcon,noThingIcon:a.noThingIcon,isShowDialog:!1},onLoad:function(){var t=this;this.getCityData(),this.handleInput=(0,c.debounce)(this.handleInput.bind(this),500),this.getOpenerEventChannel().on("initCityList",(function(e){var i=e.checkedCityMap,a=Object.values(i);t.setData({checkedCityMap:i,checkedCityArr:a})}))},getCityData:function(){var t=this;wx.showLoading({title:"正在加载",mask:!0}),i.default.getCitysFromCache().then((function(e){var i=Object.keys(e.letterMap).map((function(t){return{letter:t,list:e.letterMap[t]}})),a=[],c=[];i.forEach((function(t){c.push({label:t.letter}),a=a.concat(t.list)})),t.setData({letterArray:i,navList:c,cityList:a}),wx.hideLoading()})).catch((function(e){wx.hideLoading(),t.handleError(e,!0)}))},selectCity:function(t){var e=t.currentTarget.dataset,i=e.id,a=e.city,c=this.data,n=c.checkedCityMap,s=c.checkedCityArr;if(n[i])delete n[i];else{if(s.length>=10)return void this.toast("指定城市数量最多支持10个");n[i]=a}this.setData({checkedCityMap:n,checkedCityArr:Object.values(n)})},toggleSelectedCities:function(){var t=this.data.isShowDialog;t||this.stats("b_movie_v1b10dpr_mc"),this.setData({isShowDialog:!t})},deleteSelectedCity:function(t){this.stats("b_movie_py7866ui_mc");var e=t.detail.city,i=this.data.checkedCityMap;delete i[e.id];var a=Object.values(i);this.setData({checkedCityMap:i,checkedCityArr:a,isShowDialog:a.length>0})},closeSelectDialog:function(){this.setData({isShowDialog:!1})},navTo:function(t){var e=t.currentTarget.dataset.id;this.setData({toView:e})},confirm:function(){var t=this.data.checkedCityMap;this.getOpenerEventChannel().emit("updateCityList",{checkedCityMap:t}),wx.navigateBack()},handleInput:function(t){var e=t.detail.value,i=this.data.cityList.filter((function(t){return t.nm&&t.nm.includes(e)}));this.setData({isSearch:e.length>0,keywords:e,searchedCityList:i})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/city-list.js'});require("pages/xuanfa/cloud-cinema/city-list.js");$gwx42_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_12 || [];
function gz$gwx42_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'invitation'])
Z([[2,'&&'],[[7],[3,'themes']],[[2,'>'],[[6],[[7],[3,'themes']],[3,'length']],[1,1]]])
Z([[2,'=='],[[7],[3,'selectedThemeType']],[[6],[[7],[3,'themeType']],[3,'movie']]])
Z([3,'default-theme'])
Z([a,[3,'background: '],[[6],[[7],[3,'posterInfo']],[3,'backgroundColor']]])
Z([a,[3,'content-container '],[[2,'?:'],[[2,'&&'],[[7],[3,'themes']],[[2,'>'],[[6],[[7],[3,'themes']],[3,'length']],[1,1]]],[1,'theme-content-container'],[1,'']]])
Z([3,'title-container'])
Z([[7],[3,'isShowAvatar']])
Z([3,'avatar-container'])
Z([[7],[3,'invitationMsg']])
Z([[7],[3,'celebrityUrl']])
Z([3,'showEdit'])
Z([a,[3,'invitation-container '],[[2,'?:'],[[7],[3,'isShowAvatar']],[1,'with-avatar'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'celebrityUrl']],[1,'with-celebrity'],[1,'']]])
Z(z[10])
Z([[6],[[7],[3,'invitationText']],[3,'text2']])
Z(z[9])
Z([[7],[3,'isShowSeatNum']])
Z([3,'poster-wrapper'])
Z([[7],[3,'isShowPosterBlur']])
Z([[7],[3,'isShowBubble']])
Z([3,'bottom-info'])
Z([[2,'!'],[[7],[3,'orderId']]])
Z([[7],[3,'isShowLogo']])
Z([3,'uploadImage'])
Z([3,'upload-logo-wrapper'])
Z([3,'companyLogoUrl'])
Z([[7],[3,'companyLogoUrl']])
Z([[2,'=='],[[7],[3,'selectedThemeType']],[[6],[[7],[3,'themeType']],[3,'spring_festival']]])
Z([3,'default-theme spring-festival-theme'])
Z([3,'content-container'])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4]])
Z(z[10])
Z(z[14])
Z(z[9])
Z([3,'basic-info-wrapper'])
Z(z[16])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[2,'&&'],[[7],[3,'isShowLogoTips']],[[7],[3,'isShowLogo']]])
Z([[2,'||'],[[7],[3,'isEdit']],[[7],[3,'isShowPoster']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowPoster']]],[[7],[3,'isEdit']]])
Z([3,'doNothing'])
Z([3,'edition-wrapper'])
Z([a,[3,'padding-bottom: '],[[2,'+'],[[7],[3,'keyboardHeight']],[1,30]],[3,'px']])
Z([3,'changeLogo'])
Z([3,'option'])
Z([[7],[3,'isShowLogoNew']])
Z([3,'cancelPoster'])
Z([3,'confirmSelected'])
Z([3,'selectedPoster'])
Z([[7],[3,'isShowPoster']])
Z([[7],[3,'posterList']])
Z([[7],[3,'posterInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_12=true;
var x=['./pages/xuanfa/cloud-cinema/edit-poster.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_12_1()
var fSH=e_[x[0]].j
var cTH=_n('view')
_rz(z,cTH,'class',0,e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,1,e,s,gg)){hUH.wxVkey=1
}
var oVH=_v()
_(cTH,oVH)
if(_oz(z,2,e,s,gg)){oVH.wxVkey=1
var aZH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var t1H=_n('view')
_rz(z,t1H,'class',5,e,s,gg)
var o4H=_n('view')
_rz(z,o4H,'class',6,e,s,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,7,e,s,gg)){x5H.wxVkey=1
var o6H=_n('view')
_rz(z,o6H,'class',8,e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,9,e,s,gg)){f7H.wxVkey=1
}
var c8H=_v()
_(o6H,c8H)
if(_oz(z,10,e,s,gg)){c8H.wxVkey=1
}
f7H.wxXCkey=1
c8H.wxXCkey=1
_(x5H,o6H)
}
var h9H=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,13,e,s,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(h9H,cAI)
if(_oz(z,14,e,s,gg)){cAI.wxVkey=1
}
o0H.wxXCkey=1
cAI.wxXCkey=1
_(o4H,h9H)
x5H.wxXCkey=1
_(t1H,o4H)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,15,e,s,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,16,e,s,gg)){b3H.wxVkey=1
}
var oBI=_n('view')
_rz(z,oBI,'class',17,e,s,gg)
var lCI=_v()
_(oBI,lCI)
if(_oz(z,18,e,s,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(oBI,aDI)
if(_oz(z,19,e,s,gg)){aDI.wxVkey=1
}
lCI.wxXCkey=1
aDI.wxXCkey=1
_(t1H,oBI)
e2H.wxXCkey=1
b3H.wxXCkey=1
_(aZH,t1H)
var tEI=_n('view')
_rz(z,tEI,'class',20,e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,21,e,s,gg)){eFI.wxVkey=1
}
var bGI=_v()
_(tEI,bGI)
if(_oz(z,22,e,s,gg)){bGI.wxVkey=1
var oHI=_mz(z,'view',['catch:tap',23,'class',1,'data-type',2],[],e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,26,e,s,gg)){xII.wxVkey=1
}
xII.wxXCkey=1
_(bGI,oHI)
}
eFI.wxXCkey=1
bGI.wxXCkey=1
_(aZH,tEI)
_(oVH,aZH)
}
var cWH=_v()
_(cTH,cWH)
if(_oz(z,27,e,s,gg)){cWH.wxVkey=1
var oJI=_n('view')
_rz(z,oJI,'class',28,e,s,gg)
var fKI=_n('view')
_rz(z,fKI,'class',29,e,s,gg)
var hMI=_n('view')
_rz(z,hMI,'class',30,e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,31,e,s,gg)){oNI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',32,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,33,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,34,e,s,gg)){lQI.wxVkey=1
}
oPI.wxXCkey=1
lQI.wxXCkey=1
_(oNI,cOI)
}
var aRI=_mz(z,'view',['catchtap',35,'class',1],[],e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,37,e,s,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(aRI,eTI)
if(_oz(z,38,e,s,gg)){eTI.wxVkey=1
}
tSI.wxXCkey=1
eTI.wxXCkey=1
_(hMI,aRI)
oNI.wxXCkey=1
_(fKI,hMI)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,39,e,s,gg)){cLI.wxVkey=1
}
var bUI=_n('view')
_rz(z,bUI,'class',40,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,41,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,42,e,s,gg)){xWI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
_(fKI,bUI)
cLI.wxXCkey=1
_(oJI,fKI)
var oXI=_n('view')
_rz(z,oXI,'class',43,e,s,gg)
var fYI=_v()
_(oXI,fYI)
if(_oz(z,44,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(oXI,cZI)
if(_oz(z,45,e,s,gg)){cZI.wxVkey=1
var o2I=_mz(z,'view',['catchtap',46,'class',1,'data-type',2],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,49,e,s,gg)){c3I.wxVkey=1
}
c3I.wxXCkey=1
_(cZI,o2I)
}
var h1I=_v()
_(oXI,h1I)
if(_oz(z,50,e,s,gg)){h1I.wxVkey=1
}
fYI.wxXCkey=1
cZI.wxXCkey=1
h1I.wxXCkey=1
_(oJI,oXI)
_(cWH,oJI)
}
var oXH=_v()
_(cTH,oXH)
if(_oz(z,51,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cTH,lYH)
if(_oz(z,52,e,s,gg)){lYH.wxVkey=1
var o4I=_mz(z,'view',['catch:tap',53,'class',1,'style',2],[],e,s,gg)
var l5I=_mz(z,'view',['catchtap',56,'class',1],[],e,s,gg)
var a6I=_v()
_(l5I,a6I)
if(_oz(z,58,e,s,gg)){a6I.wxVkey=1
}
a6I.wxXCkey=1
_(o4I,l5I)
_(lYH,o4I)
}
var t7I=_mz(z,'selected-poster',['bind:closeDialog',59,'bind:confirmSelected',1,'bind:selectedItem',2,'isShow',3,'posters',4,'selectedPoster',5],[],e,s,gg)
_(cTH,t7I)
hUH.wxXCkey=1
oVH.wxXCkey=1
cWH.wxXCkey=1
oXH.wxXCkey=1
lYH.wxXCkey=1
_(r,cTH)
_ic(x[1],e_,x[0],e,s,r,gg);
fSH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/edit-poster.wxml'] = [$gwx42_XC_12, './pages/xuanfa/cloud-cinema/edit-poster.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/edit-poster.wxml'] = $gwx42_XC_12( './pages/xuanfa/cloud-cinema/edit-poster.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/edit-poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/edit-poster.js";define("pages/xuanfa/cloud-cinema/edit-poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(o,n){try{var a=t[o](n),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],i=!0,o=!1,n=void 0;try{for(var a,s=e[Symbol.iterator]();!(i=(a=s.next()).done)&&(r.push(a.value),!t||r.length!==t);i=!0);}catch(e){o=!0,n=e}finally{try{!i&&s.return&&s.return()}finally{if(o)throw n}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=require("../_cloud-cinema"),n=require("../constant/_image"),a=require("../../../scripts/utils"),s=require("../_utils"),c=require("../constant/_index"),h=getApp();h.MoviePage({val_cid:"c_movie_muypb7e2",data:{catBgImage:n.catBgImage,themeCatBgImage:n.themeCatBgImage,mottledBgImage:n.mottledBgImage,sfBgImage:n.sfBgImage,avatarBorderImage:n.avatarBorderImage,sfBasicUpBgImage:n.sfBasicUpBgImage,sfBasicCenterBgImage:n.sfBasicCenterBgImage,sfBasicDownBgImage:n.sfBasicDownBgImage,sfCoupletsHorizontal:n.sfCoupletsHorizontal,sfCoupletsLeft:n.sfCoupletsLeft,sfCoupletsRight:n.sfCoupletsRight,sfCornerLeftTop:n.sfCornerLeftTop,sfCornerRightTop:n.sfCornerRightTop,sfCornerRightBottom:n.sfCornerRightBottom,sfCornerLeftBottom:n.sfCornerLeftBottom,bubbleArrowIcon:n.bubbleArrowIcon,nameUpArrow:n.nameUpArrow,nameDownArrow:n.nameDownArrow,seatUpArrow:n.seatUpArrow,seatDownArrow:n.seatDownArrow,sfNameUpArrow:n.sfNameUpArrow,sfNameDownArrow:n.sfNameDownArrow,sfSeatUpArrow:n.sfSeatUpArrow,sfSeatDownArrow:n.sfSeatDownArrow,editInvitationArrow:n.editInvitationArrow,bubbleTriangle:n.bubbleTriangle,newIcon:n.newIcon,checkedIcon:n.checkedIcon,uncheckedIcon:n.uncheckedIcon,themeType:c.themeType,isEdit:!1,isShowAvatar:!0,isShowSeatNum:!1,isShowLogo:!1,isShowPoster:!1,initPosterUrl:"",posterInfo:{},nickName:"",avatarUrl:"",posterList:[],isFirstTime:!0,celebrityUrl:"",helpText:"",isShowBubble:!1,bubbleContent:"",formattedMovieName:"",invitationText:{text1:"",text1FontSize:"48rpx",text1LineHeight:"58rpx",text2:"",text2FontSize:"34rpx",text2LineHeight:"44rpx"},keyboardHeight:15,selectedThemeType:c.themeType.movie,isThemeTemplate:!1,isOldVersion:!1,selectedShareInfo:{},isShowLogoTips:!1,isShowLogoNew:!1,isIllegalName:!1,isIllegalInvitation:!1,isEmojiName:!1,isEmojiInvitation:!1,isShowPosterBlur:!1},onLoad:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.options=e,i=r.getOpenerEventChannel(),t.next=4,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(e){r.reportError(e)}));case 4:r._uploadImage=t.sent,i.on("initPosterUrl",(function(e){r.setData({initPosterUrl:e.initPosterUrl})})),r.setKeyboardHeight=(0,a.debounce)(r.setKeyboardHeight.bind(r),200),r.listenKeyboardHeight(),r.fetchData(),o=h.$systemInfo.SDKVersion,(0,a.compareVersion)(o,"2.22.0")<0&&r.setData({isOldVersion:!0});case 11:case"end":return t.stop()}}),t,r)})))()},fetchData:function(){var e=this,a=this.options,u=a.movieId,m=a.seatAmount,g=a.limitType,l=a.orderId,f=a.isFirstTime,p=a.celebrityUrl,d=a.helpText,v=a.dimTypeDesc,w=void 0===v?"":v,b=a.selectedThemeType,I=a.receiveType;Promise.all([(0,o.getUserInfo)(c.subType.cloud_cinema,l),(0,o.getInvitationInfo)(u),(0,o.postersByMovieId)(u)]).then(function(){var o=t(regeneratorRuntime.mark((function t(o){var a,u,v,x,y,T,S,L,B,U,k,A,D,C,_,N,P,E,R,M,H,F,j,W,O,z,q,K;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=i(o,3),u=a[0],v=void 0===u?{}:u,x=a[1],y=void 0===x?{}:x,T=a[2],S=void 0===T?[]:T,L=v.nickName,B=v.avatar,U=v.showAvatar,k=v.showCount,A=v.posterUrl,D=v.skins,C=v.showCompanyLogo,_=v.companyLogoUrl,N=v.invitationMsg,P=(D||{}).themes,E=e.data.initPosterUrl,"",R=E||(A||y.imageUrl),1.6,M=h.$systemInfo.screenWidth,j={imageId:0,imageUrl:R,imageWidth:H=2*M-100,imageHeight:F=1.6*H,posterBig:h.img(R,{w:H,h:F,c:0}),posterSmall:h.img(R,{w:130,h:183,c:0}),backgroundColor:y.backgroundColor,index:0},W=S.map((function(e,t){return e.posterBig=h.img(e.imageUrl,{w:H,h:F,c:0}),e.posterSmall=h.img(e.imageUrl,{w:130,h:183,c:0}),e.index=t,R===e.imageUrl&&(j=e),e})),e.refreshPosterInfo(j),e.showBubbleTimer(y),O=!1,z=!1,!h.get("isFirstLogoIcon")||C||_?(h.set("isFirstLogoIcon",1),O=!1,z=!1):(O=!0,z=!0),e.stats("b_movie_0y29s931_mc"),q=h.img(B,{w:115,h:115,l:0})||n.defaultAvatarUrl,K={nickName:L,avatarUrl:q,invitationMsg:N,seatAmount:m,isShowAvatar:U,isShowSeatNum:"first"!==f&&k,isShowLogo:C,companyLogoUrl:_,selectedThemeType:b,themes:P},e.setData(r({},K,{orderId:l,invitationInfo:y,limitType:parseInt(g),selectedShareInfo:K,selectedPosterInfo:j,posterList:W,celebrityUrl:h.img(p,{w:115,h:115,l:0}),helpText:d,dimTypeDesc:w&&w!==c.defaultMovieVOp.name?w+"版":"",receiveType:I,isEmojiName:(0,s.testEmoji)(L),isEmojiInvitation:(0,s.testEmoji)(N),isShowLogoTips:O,isShowLogoNew:z}),(function(){!h.get("isFirstLogoIcon")&&P&&P.length>1&&e.showEdit(),e.formatInvitationText(),e.initThemeBgDom(),e.themeAnimation()}));case 21:case"end":return t.stop()}}),t,e)})));return function(e){return o.apply(this,arguments)}}()).catch((function(t){e.reportError(t)}))},initThemeBgDom:function(){var e=this;wx.createSelectorQuery().select(".theme-wrapper").boundingClientRect((function(t){if(t){var r=t.left;e.themeWrapperLeft=r||0}})).exec()},refreshPosterInfo:function(e){var t=this;e||(e=this.data.posterInfo);var i=e.imageUrl,o=function(i,o){var n,a=t.data.invitationMsg,s=!1,c=10,u=h.$systemInfo.screenWidth-50,m=u*(n=a?1.5:1.6),g=u,l=g*n;if(i&&o){var f=i/o;(l=(g=u)*f)>m&&(g=(l=m)/f,s=!0,c=0)}l=Math.round(l),g=Math.round(g),t.setData({posterInfo:r({},e,{imageHeight:l,imageWidth:g,posterBig:h.img(e.imageUrl,{w:g,h:l,c:0}),posterBorderRadius:c}),isShowPosterBlur:s})};h.wx2promiseify(wx.getImageInfo,{src:i}).then((function(e){o(e.height,e.width)})).catch((function(e){o(),t.reportError(e)}))},selectedTheme:function(e){var t=this,r=e.currentTarget.dataset.type;this.stats("b_movie_5n5n5vx5_mc",{type:r}),this.setData({selectedThemeType:r},(function(){t.themeAnimation(),t.formatInvitationText()}))},themeAnimation:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:200;wx.createSelectorQuery().select(".activity").boundingClientRect((function(r){if(r){var i=r.left,o=r.width,n=i-(e.themeWrapperLeft||0),a=wx.createAnimation({duration:t,timingFunction:"ease",delay:0});a.width(o),a.translateX(n),a.step(),e.setData({animation:a.export()})}})).exec()},showBubbleTimer:function(e){var t=this,r=e||{},i=r.posterPopDesc,o=r.posterPopTimes,n=r.posterPopDuration,a=h.get("cloudCinemaBubbleNum")||0;if(0!==o&&o>a)return this.setData({isShowBubble:!0,bubbleContent:i}),h.set("cloudCinemaBubbleNum",a+1),void(this.bubbleTimer=setTimeout((function(){t.setData({isShowBubble:!1})}),1e3*n));this.hideBubbleTimer()},hideBubbleTimer:function(){this.setData({isShowBubble:!1}),this.bubbleTimer&&clearTimeout(this.bubbleTimer)},showPoster:function(){var e=this.data.isEdit;this.setData({isShowPoster:!0}),e&&this.cancelEdit(),this.hideBubbleTimer()},cancelPoster:function(){var e=(this.data||{}).selectedPosterInfo;this.setData({isShowPoster:!1}),this.refreshPosterInfo(e)},confirmSelected:function(){var e=this,t=(this.data||{}).posterInfo;this.setData({isShowPoster:!1,selectedPosterInfo:t},(function(){e.refreshPosterInfo()}))},selectedPoster:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var i,n,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.detail.item,n=r.data.posterInfo,!i.backgroundColor){t.next=5;break}return r.refreshPosterInfo(i),t.abrupt("return");case 5:return t.next=7,(0,o.bgColorByPoster)(i.imageUrl).catch((function(e){return r.reportError(e)}));case 7:a=t.sent,i.backgroundColor=a||n.backgroundColor,r.refreshPosterInfo(i);case 10:case"end":return t.stop()}}),t,r)})))()},uploadImage:function(e){var t=e.currentTarget.dataset.type,r=this.data.isOldVersion,i=this;"companyLogoUrl"===t&&(this.stats("b_movie_wvnrvegt_mc"),this.setData({isShowLogoTips:!1})),h.wx2promiseify(wx.chooseImage,{count:1}).then((function(e){var o=e.tempFilePaths;if(o&&1===o.length){var n=o[0];r?i.uploadImageRequest(n,t):h.wx2promiseify(wx.editImage,{src:n}).then((function(e){var r=e.errMsg,o=e.tempFilePath;"editImage:ok"===r&&i.uploadImageRequest(o,t)})).catch((function(e){i.reportError({message:"云包场-图片编辑失败",err:e})}))}})).catch((function(e){i.reportError({message:"云包场-选择图片失败",err:e})}))},uploadImageRequest:function(t,r){var i=this;this.loadingWithTitle({isLoading:!0,title:"图片上传中",duration:3e4}),this._uploadImage(t).then((function(t){if(i.loadingWithTitle({isLoading:!1}),!t)throw new Error("图片上传失败");i.setData(e({},r,h.img(t,{w:120,h:120})))})).catch((function(e){i.loadingWithTitle({isLoading:!1}),i.reportError({message:"云包场-图片上传失败",error:e})}))},showEdit:function(){this.stats("view","b_movie_7o59ggt1_mv"),this.setData({isEdit:!0}),this.cancelPoster()},closeEdit:function(){this.setData({isEdit:!1},(function(){wx.pageScrollTo({scrollTop:0})})),this.hideBubbleTimer()},cancelEdit:function(){var e=(this.data||{}).selectedShareInfo;this.stats("b_movie_3nn8t5pe_mc"),this.setData(r({},e)),this.closeEdit()},confirmEdit:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,o,n,a,s,c,h,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data||{},i=r.nickName,o=r.avatarUrl,n=r.invitationMsg,a=r.seatAmount,s=r.isShowAvatar,c=r.isShowSeatNum,h=r.isShowLogo,u=r.companyLogoUrl,i&&0!==e.byteLength(i)){t.next=6;break}return e.toast("请输入包场人昵称"),t.abrupt("return");case 6:if(!(e.byteLength(i)>16)){t.next=9;break}return e.toast("包场人昵称不超过8个字"),t.abrupt("return");case 9:if(!(e.byteLength(n)>40)){t.next=12;break}return e.toast("邀请语不超过20个字"),t.abrupt("return");case 12:return t.next=14,e.fetchWordsScreen("nickName",i);case 14:if(!t.sent){t.next=17;break}return t.abrupt("return");case 17:return t.next=19,e.fetchWordsScreen("invitationMsg",n);case 19:if(!t.sent){t.next=22;break}return t.abrupt("return");case 22:if(!h||u){t.next=25;break}return e.toast("您还未上传公司logo"),t.abrupt("return");case 25:e.stats("b_movie_54mk84rb_mc"),e.setData({selectedShareInfo:{nickName:i,avatarUrl:o,invitationMsg:n,seatAmount:a,isShowAvatar:s,isShowSeatNum:c,isShowLogo:h,companyLogoUrl:u}},(function(){e.refreshPosterInfo()})),e.closeEdit();case 28:case"end":return t.stop()}}),t,e)})))()},changeAvatar:function(e){var t=this.data.isShowAvatar;this.stats("b_movie_p8gzjazd_mc"),this.setData({isShowAvatar:!t},this.formatInvitationText)},formatInvitationText:function(){var e=this.data,t=e.invitationInfo,r=e.isShowAvatar,i=e.celebrityUrl,o=e.nickName,n=e.invitationText,s=e.helpText,h=e.dimTypeDesc,u=e.selectedThemeType,m=e.receiveType,g=t.movieName,l=void 0===g?"":g,f=n.text1,p=n.text2,d=n.text1FontSize,v=n.text1LineHeight,w=n.text2FontSize,b=n.text2LineHeight,I="",x="";m==c.orderReceiveType.special&&(x="特殊场");var y=h.length,T=x.length;if(f=o,p="邀您观影"+h+"《"+l+"》"+x,i){var S=r?16:20;S-=y,f=o+"邀您观影"+h+"《"+l+"》";var L=(0,a.getStringByteLength)(f)/2;I=L>S?l.substring(0,l.length-(L-S))+"...":l,p=s,d=r?"28rpx":"32rpx",v="42rpx",w=r?"28rpx":"32rpx",b="42rpx"}else if(u==c.themeType.spring_festival){var B=r?11:15;B=B-y-T;var U=r?13:17;U=U-y-T,w="30rpx",l.length>B&&(p="邀您观影"+h+"《"+(l=l.substring(0,U)+(l.length>U?"...":""))+"》"+x,w="26rpx")}else{var k=r?11:15;k=k-y-T;var A=r?13:17;A=A-y-T,w="36rpx",l.length>k&&(w="26rpx",p="邀您观影"+h+"《"+(l=l.substring(0,A)+(l.length>A?"...":""))+"》"+x)}this.setData({formattedMovieName:I,invitationText:{text1:f,text1FontSize:d,text1LineHeight:v,text2:p,text2FontSize:w,text2LineHeight:b}})},changeSeatNum:function(){var e=this.data.isShowSeatNum;this.stats("b_movie_0ktg8b4l_mc"),this.setData({isShowSeatNum:!e})},changeLogo:function(){var e=this.data.isShowLogo;h.get("isFirstLogoIcon")||h.set("isFirstLogoIcon",1),this.stats("b_movie_0y29s931_mc"),this.setData({isShowLogo:!e,isShowLogoNew:!1},(function(){wx.pageScrollTo({scrollTop:1e3})}))},byteLength:function(e){var t=0;if(e.length<=0)return t;for(var r=0;r<e.length;r++)t+=e.charCodeAt(r)>255?2:1;return t},bindBlur:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.detail.value,o=e.target.dataset.type,t.next=4,r.fetchWordsScreen(o,i);case 4:if(!t.sent){t.next=7;break}return t.abrupt("return");case 7:r.formatInvitationText();case 8:case"end":return t.stop()}}),t,r)})))()},inputChange:function(t){var r,i=t.detail.value,o=t.target.dataset.type,n="";"nickName"===o&&(n="isEmojiName",this.byteLength(i)>16&&this.toast("包场人昵称不超过8个字")),"invitationMsg"===o&&(n="isEmojiInvitation",this.byteLength(i)>40&&this.toast("邀请语不超过20个字"));var a=(0,s.formatWriteText)(i);a=a&&a.length>0?i:"",this.setData((e(r={},n,(0,s.testEmoji)(i)),e(r,o,a),r))},fetchWordsScreen:function(e,r){var i=this;return t(regeneratorRuntime.mark((function t(){var n,a,s,c,h,u,m,g;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=i.options.movieId,a=void 0,"nickName"===e?a=1:"invitationMsg"===e&&(a=2),t.next=5,(0,o.wordsScreen)(r,n,a).catch();case 5:if(t.t0=t.sent,t.t0){t.next=8;break}t.t0={};case 8:if(s=t.t0,h=(c=s||{}).success,u=c.errMsg,m=c.data,g="","nickName"===e?g="昵称含有敏感词，请重新填写":"invitationMsg"===e&&(g="邀请语含有敏感词，请重新填写"),h){t.next=15;break}return i.toast(u||g),t.abrupt("return",!0);case 15:if(!m||!m.illegal){t.next=18;break}return i.toast(u||g),t.abrupt("return",!0);case 18:return t.abrupt("return",!1);case 19:case"end":return t.stop()}}),t,i)})))()},listenKeyboardHeight:function(){var e=this;wx.onKeyboardHeightChange((function(t){e.setKeyboardHeight(t.height)}))},setKeyboardHeight:function(e){this.setData({keyboardHeight:e})},confirm:function(){var e=this,t=this.data,r=t.isShowAvatar,i=t.nickName,n=t.avatarUrl,a=t.isShowSeatNum,s=t.posterInfo,c=t.invitationMsg,h=void 0===c?"":c,u=t.isShowLogo,m=t.companyLogoUrl,g=void 0===m?"":m,l=t.selectedThemeType,f=this.options,p=f.movieId,d=f.orderId,v={movieId:p,avatar:n,showAvatar:r,nickName:i,showCount:a,orderId:d,posterUrl:s.imageUrl,showCompanyLogo:u?1:0,companyLogoUrl:g||"",invitationMsg:h||"",skinTheme:l};(0,o.saveShareInfo)(v).then((function(t){e.getOpenerEventChannel().emit("updateUserInfo",{nickName:i,avatar:n,isShowAvatar:r,isShowSeatNum:a,posterUrl:s.imageUrl,isShowLogo:u,companyLogoUrl:g,invitationMsg:h,selectedThemeType:l}),wx.navigateBack()})).catch((function(t){e.reportError(t),e.toast("网络请求出错，请稍后重试")}))},onUnLoad:function(){wx.offKeyboardHeightChange((function(){})),clearTimeout(this.bubbleTimer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/edit-poster.js'});require("pages/xuanfa/cloud-cinema/edit-poster.js");$gwx42_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_13 || [];
function gz$gwx42_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-left-color: #000000;border-bottom-color:#000000'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'tabType']],[1,'movie']],[[7],[3,'navigationBtns']],[1,null]])
Z([3,'#ffffff'])
Z([3,'云包场'])
Z([[7],[3,'navigationTextStyle']])
Z([3,'cloud-cinema-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowHelpView']]],[[7],[3,'isShowTabTemplate']]])
Z([[7],[3,'isShowCelebrityBubble']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tabType']],[1,'movie']],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'cloud-cinema-wrapper'])
Z([3,'refreshPageData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[12])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'marqueeList']],[[2,'>'],[[6],[[7],[3,'marqueeList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'isShowHelpView']]]])
Z([3,'showMyCloudDetail'])
Z([3,'marquee'])
Z([[7],[3,'marqueeList']])
Z([[7],[3,'isShowHelpView']])
Z([3,'gotoMovieList'])
Z([a,[3,'movie-block '],[[2,'?:'],[[7],[3,'isShowHelpView']],[1,'help-movie'],[1,'']]])
Z([[6],[[7],[3,'movie']],[3,'movieId']])
Z([[2,'!'],[[7],[3,'isHideMovieSelect']]])
Z(z[22])
Z([[7],[3,'goodsCardInfo']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'goodsCardInfo']],[3,'cards']])
Z(z[25])
Z([[9],[[9],[[9],[[8],'goods',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'isLargeWidth',[[7],[3,'isLargeWidth']]]],[[8],'goodsItemWidth',[[7],[3,'goodsItemWidth']]]])
Z([3,'goods-item'])
Z([3,'receive-type'])
Z([[2,'&&'],[[7],[3,'useDetailJumperUrl']],[[2,'!'],[[7],[3,'isShowHelpView']]]])
Z(z[25])
Z(z[26])
Z([[7],[3,'receiveTypeList']])
Z(z[25])
Z([3,'selectedReceiveType'])
Z([a,[3,'item-wrapper '],[[2,'?:'],[[7],[3,'isLargeWidth']],[1,'large-item'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'selectedOptions']],[3,'receiveType']],[3,'type']],[[6],[[7],[3,'item']],[3,'type']]],[1,'active'],[1,'']],[3,' scroll-view-stats']])
Z([[7],[3,'item']])
Z([3,'b_moviepro_5tnknh89_mv'])
Z([[2,'+'],[1,'receive-type-'],[[6],[[7],[3,'item']],[3,'type']]])
Z([[8],'type',[[6],[[7],[3,'item']],[3,'type']]])
Z([a,[3,'min-width: '],[[7],[3,'receiveTypeWidth']],[3,'px']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[7],[3,'isShowSpecialDesc']])
Z([3,'config'])
Z([3,'gotoEditPoster'])
Z([3,'config-item'])
Z([[2,'&&'],[[7],[3,'skinBubble']],[[2,'!'],[[7],[3,'isShowHelpView']]]])
Z([3,'info'])
Z([[7],[3,'isShowAvatar']])
Z([[6],[[7],[3,'userInfo']],[3,'nickName']])
Z([[6],[[6],[[7],[3,'selectedOptions']],[3,'movieVersion']],[3,'name']])
Z([3,'enableSelect'])
Z(z[48])
Z([3,'movieVersion'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFirstShowDimType']],[[7],[3,'movieVersionIcon']]],[[2,'!'],[[7],[3,'isShowHelpView']]]])
Z([[2,'!'],[[6],[[6],[[7],[3,'selectParams']],[3,'movieVersion']],[3,'disabled']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'isPreSaleLockBoxMovie']],[[2,'!'],[[7],[3,'isShowHelpView']]]])
Z(z[54])
Z(z[48])
Z([3,'limitType'])
Z([3,'b_movie_9cmdg3gg_mc'])
Z([[2,'>'],[[6],[[7],[3,'selectedCities']],[3,'length']],[1,0]])
Z([3,'gotoCityList'])
Z([3,'limit-desc'])
Z([[7],[3,'selectedCities']])
Z(z[25])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'selectedCities']],[3,'length']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'selectedCinemas']],[3,'length']],[1,0]])
Z([3,'gotoCinemaList'])
Z(z[66])
Z([[7],[3,'selectedCinemas']])
Z(z[25])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'selectedCinemas']],[3,'length']],[1,1]]])
Z(z[18])
Z([[2,'&&'],[[7],[3,'movieServiceList']],[[2,'>'],[[6],[[7],[3,'movieServiceList']],[3,'length']],[1,0]]])
Z([[2,'!'],[[7],[3,'isShowHelpView']]])
Z(z[78])
Z([[2,'||'],[[6],[[7],[3,'selectedGoods']],[3,'totalOriginSellPrice']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'selectedGoods']],[3,'payPrice']],[1,0]])
Z([3,'theme-red'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tabType']],[1,'celebrity']],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'celebrity-cloud-cinema-wrapper'])
Z([3,'showCelebrityModal'])
Z([a,[3,'celebrity-movie-wrapper '],[[2,'?:'],[[6],[[7],[3,'celebrityMovie']],[3,'movieId']],[1,''],[1,'no-movie-wrapper']]])
Z([[6],[[7],[3,'celebrityMovie']],[3,'id']])
Z([[6],[[7],[3,'celebrityInfo']],[3,'celebrityName']])
Z([[7],[3,'bookingCardList']])
Z([3,'booking-type-wrapper'])
Z([3,'select-booking-type'])
Z([3,'showCelebrityBookingExplain'])
Z([3,'explain-wrapper'])
Z([[7],[3,'isShowBookingExplainBubble']])
Z(z[94])
Z(z[94])
Z([[2,'&&'],[[7],[3,'bookingCardList']],[[2,'>'],[[6],[[7],[3,'bookingCardList']],[3,'length']],[1,0]]])
Z(z[25])
Z(z[26])
Z(z[89])
Z(z[25])
Z([[9],[[9],[[9],[[9],[[9],[[8],'booking',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectedBookingType',[[7],[3,'selectedBookingType']]]],[[8],'isShowCelebrityImg',[[2,'!'],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'dealType']],[1,3]],[[6],[[7],[3,'celebrityInfo']],[3,'id']]]]]]],[[8],'isLargeWidth',[[7],[3,'isLargeWidth']]]],[[8],'maoyanLogo',[[7],[3,'maoyanLogo']]]])
Z([3,'booking-item'])
Z([[7],[3,'isShowBookingCardError']])
Z(z[46])
Z([3,'showBookingDateModal'])
Z(z[48])
Z([[2,'>'],[[6],[[7],[3,'selectedBookingDate']],[3,'length']],[1,1]])
Z(z[48])
Z([[7],[3,'isShowBookingShowTimeBubble']])
Z(z[110])
Z(z[110])
Z([[7],[3,'isShowBookingTicketCount']])
Z([3,'gotoCelebrityEditPoster'])
Z(z[48])
Z([[6],[[7],[3,'celebrityUserInfo']],[3,'nickName']])
Z([[2,'&&'],[[7],[3,'celebrityServiceList']],[[2,'>'],[[6],[[7],[3,'celebrityServiceList']],[3,'length']],[1,0]]])
Z([[7],[3,'celebrityUseServiceJumperUrl']])
Z([3,'closeSelectDialog'])
Z([3,'selectCallback'])
Z([[6],[[7],[3,'selectParams']],[3,'limitType']])
Z(z[119])
Z(z[120])
Z(z[21])
Z([[6],[[7],[3,'selectParams']],[3,'movieVersion']])
Z([[7],[3,'isShowConfirm']])
Z([[9],[[9],[[9],[[8],'isShow',[[7],[3,'isFirstShowTimeLimit']]],[[10],[[7],[3,'upgradeInfo']]]],[[8],'maoyanLogo',[[7],[3,'maoyanLogo']]]],[[8],'modalCloseIcon',[[7],[3,'modalCloseIcon']]]])
Z([3,'time-limit-modal'])
Z([[9],[[9],[[9],[[8],'isShow',[[7],[3,'isShowSpecialModal']]],[[10],[[7],[3,'specialInfo']]]],[[8],'movieName',[[6],[[7],[3,'movie']],[3,'name']]]],[[8],'modalCloseIcon',[[7],[3,'modalCloseIcon']]]])
Z([3,'special-modal'])
Z([3,'showMyCloud'])
Z([3,'gotoHelp'])
Z([3,'onHandleHelp'])
Z([3,'cloudDetailModal'])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'movieId']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'movie']],[3,'name']],[1,'']])
Z(z[132])
Z([3,'helpDetailModal'])
Z([3,'onSelectedBookingDate'])
Z([3,'bookingDateSelect'])
Z(z[21])
Z([3,'onSelectedCelebrity'])
Z([3,'celebrityMovieSelect'])
Z([3,'celebrityBookingModal'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_13=true;
var x=['./pages/xuanfa/cloud-cinema/index.wxml','../component/goods-item/_index.wxml','../component/time-limit-modal/_index.wxml','../component/special-modal/_index.wxml','../component/booking-item/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_13_1()
var b9I=e_[x[0]].i
var o0I=e_[x[0]].j
_ai(b9I,x[1],e_,x[0],1,1)
_ai(b9I,x[2],e_,x[0],1,52)
_ai(b9I,x[3],e_,x[0],1,109)
_ai(b9I,x[4],e_,x[0],1,163)
var oBJ=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'customBtns',1,'navBgColor',1,'navigationText',2,'navigationTextStyle',3],[],e,s,gg)
_(r,oBJ)
var fCJ=_n('view')
_rz(z,fCJ,'class',5,e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,6,e,s,gg)){cDJ.wxVkey=1
var oHJ=_v()
_(cDJ,oHJ)
if(_oz(z,7,e,s,gg)){oHJ.wxVkey=1
}
oHJ.wxXCkey=1
}
var hEJ=_v()
_(fCJ,hEJ)
if(_oz(z,8,e,s,gg)){hEJ.wxVkey=1
var lIJ=_n('view')
_rz(z,lIJ,'class',9,e,s,gg)
var fQJ=_mz(z,'exception',['bind:refresh',10,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(lIJ,fQJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,14,e,s,gg)){aJJ.wxVkey=1
var cRJ=_mz(z,'marquee',['bind:clickDetail',15,'id',1,'marqueeList',2],[],e,s,gg)
_(aJJ,cRJ)
}
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,18,e,s,gg)){tKJ.wxVkey=1
}
var hSJ=_mz(z,'view',['catch:tap',19,'class',1],[],e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,21,e,s,gg)){oTJ.wxVkey=1
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,22,e,s,gg)){cUJ.wxVkey=1
}
cUJ.wxXCkey=1
}
else{oTJ.wxVkey=2
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,23,e,s,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
}
oTJ.wxXCkey=1
_(lIJ,hSJ)
var eLJ=_v()
_(lIJ,eLJ)
if(_oz(z,24,e,s,gg)){eLJ.wxVkey=1
var lWJ=_v()
_(eLJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_v()
_(b1J,x3J)
var o4J=_oz(z,30,eZJ,tYJ,gg)
var f5J=_gd(x[0],o4J,e_,d_)
if(f5J){
var c6J=_1z(z,29,eZJ,tYJ,gg) || {}
var cur_globalf=gg.f
x3J.wxXCkey=3
f5J(c6J,c6J,x3J,gg)
gg.f=cur_globalf
}
else _w(o4J,x[0],1,3565)
return b1J
}
lWJ.wxXCkey=2
_2z(z,27,aXJ,e,s,gg,lWJ,'item','index','index')
}
var h7J=_n('view')
_rz(z,h7J,'class',31,e,s,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,32,e,s,gg)){o8J.wxVkey=1
}
var o0J=_v()
_(h7J,o0J)
var lAK=function(tCK,aBK,eDK,gg){
var oFK=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',37,'class',1,'data-item',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5,'style',6],[],tCK,aBK,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,44,tCK,aBK,gg)){xGK.wxVkey=1
}
xGK.wxXCkey=1
_(eDK,oFK)
return eDK
}
o0J.wxXCkey=2
_2z(z,35,lAK,e,s,gg,o0J,'item','index','index')
var c9J=_v()
_(h7J,c9J)
if(_oz(z,45,e,s,gg)){c9J.wxVkey=1
}
o8J.wxXCkey=1
c9J.wxXCkey=1
_(lIJ,h7J)
var oHK=_n('view')
_rz(z,oHK,'class',46,e,s,gg)
var hKK=_mz(z,'view',['catchtap',47,'class',1],[],e,s,gg)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,49,e,s,gg)){oLK.wxVkey=1
}
var cMK=_n('view')
_rz(z,cMK,'class',50,e,s,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,51,e,s,gg)){oNK.wxVkey=1
}
var lOK=_v()
_(cMK,lOK)
if(_oz(z,52,e,s,gg)){lOK.wxVkey=1
}
oNK.wxXCkey=1
lOK.wxXCkey=1
_(hKK,cMK)
oLK.wxXCkey=1
_(oHK,hKK)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,53,e,s,gg)){fIK.wxVkey=1
var aPK=_mz(z,'view',['catchtap',54,'class',1,'data-area',2],[],e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,57,e,s,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(aPK,eRK)
if(_oz(z,58,e,s,gg)){eRK.wxVkey=1
}
tQK.wxXCkey=1
eRK.wxXCkey=1
_(fIK,aPK)
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,59,e,s,gg)){cJK.wxVkey=1
var bSK=_mz(z,'view',['bind:tap',60,'class',1,'data-area',2,'data-bid',3],[],e,s,gg)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,64,e,s,gg)){oTK.wxVkey=1
var oVK=_mz(z,'view',['catchtap',65,'class',1],[],e,s,gg)
var fWK=_v()
_(oVK,fWK)
var cXK=function(oZK,hYK,c1K,gg){
var l3K=_v()
_(c1K,l3K)
if(_oz(z,69,oZK,hYK,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
return c1K
}
fWK.wxXCkey=2
_2z(z,67,cXK,e,s,gg,fWK,'item','index','index')
_(oTK,oVK)
}
var xUK=_v()
_(bSK,xUK)
if(_oz(z,70,e,s,gg)){xUK.wxVkey=1
var a4K=_mz(z,'view',['catchtap',71,'class',1],[],e,s,gg)
var t5K=_v()
_(a4K,t5K)
var e6K=function(o8K,b7K,x9K,gg){
var fAL=_v()
_(x9K,fAL)
if(_oz(z,75,o8K,b7K,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
return x9K
}
t5K.wxXCkey=2
_2z(z,73,e6K,e,s,gg,t5K,'item','index','index')
_(xUK,a4K)
}
oTK.wxXCkey=1
xUK.wxXCkey=1
_(cJK,bSK)
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(lIJ,oHK)
var bMJ=_v()
_(lIJ,bMJ)
if(_oz(z,76,e,s,gg)){bMJ.wxVkey=1
}
var oNJ=_v()
_(lIJ,oNJ)
if(_oz(z,77,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(lIJ,xOJ)
if(_oz(z,78,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(lIJ,oPJ)
if(_oz(z,79,e,s,gg)){oPJ.wxVkey=1
}
var cBL=_mz(z,'custom-price',['originPrice',80,'price',1,'themeStyle',2],[],e,s,gg)
_(lIJ,cBL)
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
eLJ.wxXCkey=1
bMJ.wxXCkey=1
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(hEJ,lIJ)
}
var oFJ=_v()
_(fCJ,oFJ)
if(_oz(z,83,e,s,gg)){oFJ.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',84,e,s,gg)
var oFL=_mz(z,'view',['catch:tap',85,'class',1],[],e,s,gg)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,87,e,s,gg)){lGL.wxVkey=1
var aHL=_v()
_(lGL,aHL)
if(_oz(z,88,e,s,gg)){aHL.wxVkey=1
}
aHL.wxXCkey=1
}
lGL.wxXCkey=1
_(hCL,oFL)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,89,e,s,gg)){oDL.wxVkey=1
var tIL=_n('view')
_rz(z,tIL,'class',90,e,s,gg)
var bKL=_n('view')
_rz(z,bKL,'class',91,e,s,gg)
var oNL=_mz(z,'view',['catch:tap',92,'class',1],[],e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,94,e,s,gg)){fOL.wxVkey=1
}
fOL.wxXCkey=1
_(bKL,oNL)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,95,e,s,gg)){oLL.wxVkey=1
}
var xML=_v()
_(bKL,xML)
if(_oz(z,96,e,s,gg)){xML.wxVkey=1
}
oLL.wxXCkey=1
xML.wxXCkey=1
_(tIL,bKL)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,97,e,s,gg)){eJL.wxVkey=1
var cPL=_v()
_(eJL,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_v()
_(oTL,aVL)
var tWL=_oz(z,103,cSL,oRL,gg)
var eXL=_gd(x[0],tWL,e_,d_)
if(eXL){
var bYL=_1z(z,102,cSL,oRL,gg) || {}
var cur_globalf=gg.f
aVL.wxXCkey=3
eXL(bYL,bYL,aVL,gg)
gg.f=cur_globalf
}
else _w(tWL,x[0],1,11185)
return oTL
}
cPL.wxXCkey=2
_2z(z,100,hQL,e,s,gg,cPL,'item','index','index')
}
else if(_oz(z,104,e,s,gg)){eJL.wxVkey=2
}
eJL.wxXCkey=1
_(oDL,tIL)
}
var oZL=_n('view')
_rz(z,oZL,'class',105,e,s,gg)
var o2L=_mz(z,'view',['catch:tap',106,'class',1],[],e,s,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,108,e,s,gg)){f3L.wxVkey=1
}
f3L.wxXCkey=1
_(oZL,o2L)
var c4L=_n('view')
_rz(z,c4L,'class',109,e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,110,e,s,gg)){h5L.wxVkey=1
}
var o6L=_v()
_(c4L,o6L)
if(_oz(z,111,e,s,gg)){o6L.wxVkey=1
}
var c7L=_v()
_(c4L,c7L)
if(_oz(z,112,e,s,gg)){c7L.wxVkey=1
}
h5L.wxXCkey=1
o6L.wxXCkey=1
c7L.wxXCkey=1
_(oZL,c4L)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,113,e,s,gg)){x1L.wxVkey=1
}
x1L.wxXCkey=1
_(hCL,oZL)
var o8L=_mz(z,'view',['catch:tap',114,'class',1],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,116,e,s,gg)){l9L.wxVkey=1
}
l9L.wxXCkey=1
_(hCL,o8L)
var cEL=_v()
_(hCL,cEL)
if(_oz(z,117,e,s,gg)){cEL.wxVkey=1
var a0L=_v()
_(cEL,a0L)
if(_oz(z,118,e,s,gg)){a0L.wxVkey=1
}
a0L.wxXCkey=1
}
oDL.wxXCkey=1
cEL.wxXCkey=1
_(oFJ,hCL)
}
var tAM=_mz(z,'config-select',['bind:closeSelectDialog',119,'bind:selectCallback',1,'params',2],[],e,s,gg)
_(fCJ,tAM)
var eBM=_mz(z,'movie-version-select',['bind:closeSelectDialog',122,'bind:selectCallback',1,'movieId',2,'params',3],[],e,s,gg)
_(fCJ,eBM)
var cGJ=_v()
_(fCJ,cGJ)
if(_oz(z,126,e,s,gg)){cGJ.wxVkey=1
}
var bCM=_v()
_(fCJ,bCM)
var oDM=_oz(z,128,e,s,gg)
var xEM=_gd(x[0],oDM,e_,d_)
if(xEM){
var oFM=_1z(z,127,e,s,gg) || {}
var cur_globalf=gg.f
bCM.wxXCkey=3
xEM(oFM,oFM,bCM,gg)
gg.f=cur_globalf
}
else _w(oDM,x[0],1,17543)
var fGM=_v()
_(fCJ,fGM)
var cHM=_oz(z,130,e,s,gg)
var hIM=_gd(x[0],cHM,e_,d_)
if(hIM){
var oJM=_1z(z,129,e,s,gg) || {}
var cur_globalf=gg.f
fGM.wxXCkey=3
hIM(oJM,oJM,fGM,gg)
gg.f=cur_globalf
}
else _w(cHM,x[0],1,17672)
var cKM=_n('show-my-cloud')
_rz(z,cKM,'id',131,e,s,gg)
_(fCJ,cKM)
var oLM=_mz(z,'cloud-detail-modal',['bind:gotoHelp',132,'bind:onHandleHelp',1,'id',2,'movieId',3,'movieName',4],[],e,s,gg)
_(fCJ,oLM)
var lMM=_mz(z,'help-detail-modal',['bind:gotoHelp',137,'id',1],[],e,s,gg)
_(fCJ,lMM)
var aNM=_mz(z,'booking-date-select',['bind:onSelectedBookingDate',139,'id',1,'movieId',2],[],e,s,gg)
_(fCJ,aNM)
var tOM=_mz(z,'celebrity-movie-select',['bind:onSelectedCelebrity',142,'id',1],[],e,s,gg)
_(fCJ,tOM)
var ePM=_n('celebrity-booking-modal')
_rz(z,ePM,'id',144,e,s,gg)
_(fCJ,ePM)
cDJ.wxXCkey=1
hEJ.wxXCkey=1
hEJ.wxXCkey=3
oFJ.wxXCkey=1
cGJ.wxXCkey=1
_(r,fCJ)
var xAJ=_v()
_(r,xAJ)
if(_oz(z,145,e,s,gg)){xAJ.wxVkey=1
var bQM=_mz(z,'yoda-slider',['bind:sliderEvent',146,'id',1,'title',2],[],e,s,gg)
_(xAJ,bQM)
}
_ic(x[5],e_,x[0],e,s,r,gg);
xAJ.wxXCkey=1
xAJ.wxXCkey=3
b9I.pop()
b9I.pop()
b9I.pop()
b9I.pop()
o0I.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/index.wxml'] = [$gwx42_XC_13, './pages/xuanfa/cloud-cinema/index.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/index.wxml'] = $gwx42_XC_13( './pages/xuanfa/cloud-cinema/index.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/index.js";define("pages/xuanfa/cloud-cinema/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function o(r,a){try{var s=t[r](a),n=s.value}catch(e){return void i(e)}if(!s.done)return Promise.resolve(n).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(n)}("next")}))}}var i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],o=!0,r=!1,a=void 0;try{for(var s,n=e[Symbol.iterator]();!(o=(s=n.next()).done)&&(i.push(s.value),!t||i.length!==t);o=!0);}catch(e){r=!0,a=e}finally{try{!o&&n.return&&n.return()}finally{if(r)throw a}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},r=require("../_cloud-cinema"),a=require("../_celebrity"),s=require("../constant/_image"),n=require("../constant/_celebrity"),c=require("../constant/_index"),l=require("../../../scripts/utils"),d=require("../_utils"),m=getApp(),u={receiveType:"b_movie_vae9opb4_mc",limitType:"b_movie_3gxl3b3n_mc"},h="c_movie_3iz5yi5f",v={val_cid:h,data:{closeIcon:s.closeIcon,rightArrowBrown:s.rightArrowBrown,rightArrowBlack:s.rightArrowBlack,rightArrowDark:s.rightArrowDark,modalCloseIcon:s.modalCloseIcon,scaleBgImage:s.scaleBgImage,infoIcon:s.infoIcon,checkedIcon:s.checkedIcon,uncheckedIcon:s.uncheckedIcon,exclamationMark:s.exclamationMark,startTimeCheckedIcon:s.startTimeCheckedIcon,startTimeUnCheckedIcon:s.startTimeUnCheckedIcon,grayIIcon:n.grayIIcon,maoyanLogo:s.maoyanLogo,tabType:"movie",isShowTabTemplate:!!m.get("_cache_show_tab_template",!1),navigationTextStyle:"color: #000000",navigationBtns:[],receiveTypeList:c.receiveOptions,orderReceiveType:c.orderReceiveType,serviceList:[],movieServiceList:[],selectParams:{limitType:{activeId:1,options:c.limitOptions,isShow:!1,title:"观影地点限制",area:"limitType"},movieVersion:{activeId:0,options:[],isShow:!1,title:"影片版本选择",area:"movieVersion",disabled:!0}},selectedOptions:{receiveType:c.receiveOptions[0],limitType:c.limitOptions[0],movieVersion:null},movie:{},remindInfo:{},goodsCardInfo:{},selectedGoods:{},selectedCities:[],selectedCinemas:[],isShowAvatar:!0,isShowConfirm:!1,isShowSeatNum:!1,isFirstTime:!0,exception:{type:0},defaultAvatarUrl:s.defaultAvatarUrl,avatarBorderImage:s.avatarBorderImage,movieVersionIcon:"",isCheckMyCloudCinema:!0,isFirstShowDimType:!1,isFirstShowTimeLimit:!1,isLargeWidth:!1,goodsItemWidth:108,receiveTypeWidth:165,isShowSpecialModal:!1,isShowSpecialDesc:!1,isThemeTemplate:!0,selectedThemeType:c.themeType.movie,isShowCelebrityBubble:!1,isShowHelpView:!1,helpInfo:{},isHideMovieSelect:!1,celebrityMovie:{},celebrityInfo:{},celebrityUserInfo:{},cacheCelebrityMovieList:[],catchCelebrityMovieListTimestamp:0,bookingCardList:[],selectedBookingType:{},isShowBookingCardError:!1,city:{},bookingShowDate:{},selectedBookingDate:[],bookingMaxCount:5,selectedBookingNum:1,selectedBookingStartTime:2,bookingShowTime:[{id:n.SHOW_TIME_TYPE.ALL,desc:"全部时段",selected:!1},{id:n.SHOW_TIME_TYPE.HOT,desc:"黄金时段",selected:!0}],celebrityInstructionDesc:"",isShowBookingExplainBubble:!1,bookingShowTimeBubbleDesc:"",isShowBookingShowTimeBubble:!1,bookingTicketCount:[],isShowBookingTicketCount:!1,selectedBookingTicketCount:null,selectedCelebrityThemeType:"movie",celebrityMoviePosterUrl:"",celebrityUseServiceJumperUrl:""},onLoad:function(e){var i=this;this.opts=e,this.opts.rankId?v.val_cid="c_movie_bi28cklt":v.val_cid=h,this.opts.tabType&&this.setData({tabType:this.opts.tabType}),this.initDefaultInfo(),m.checkLogin(t(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i.fetchCelebritySetting(),i.initPageData(i.opts.tabType,!0);case 2:case"end":return e.stop()}}),e,i)})))),wx.onUserCaptureScreen((function(e){var t=i.data.movie;i.stats("view","b_movie_1rt445aq_mv",{movie_id:t.movieId,custom:{page_cid:h}})})),this.gotoCelebrityOrder=(0,l.debounce)(this.gotoCelebrityOrder.bind(this),200)},initDefaultInfo:function(){var e=this,t=m.$systemInfo,i=t.SDKVersion,o=t.windowWidth;if((0,l.compareVersion)(i,"2.7.3")<0&&this.toast("当前微信版本过低，影响云包场体验效果，请升级微信。",1e4),o){var r=Math.floor((o-20-20-5-5)/3);r<108&&(r=108),r>126&&(r=126),this.setData({goodsItemWidth:r,isLargeWidth:o>=414})}if(this.initReceiveTypeWidth(),this.opts.rankId){this.setData({isShowHelpView:!0,isHideMovieSelect:!0,isFirstTime:!1});try{this.getOpenerEventChannel().on("initHelpData",(function(t){var i=t||{},o=i.helpInfo,r=i.dealId,a=i.quantity,s=i.limitType,n=i.movieVersion,l=i.posterUrl,d=void 0===l?"":l,m=i.isShowSeatNum,u=void 0!==m&&m;e.fetchGoodsCardList(!1,r,a),e.setData({helpInfo:o,posterUrl:d,isShowSeatNum:u,selectedOptions:{receiveType:c.receiveOptions[0],limitType:s,movieVersion:n}})}))}catch(e){}}var a=m.get("cloud-cinema-city")||m.$location.city||{id:1,nm:"北京"};this.setData({city:a})},initReceiveTypeWidth:function(){var e=m.$systemInfo.windowWidth,t=this.data,i=t.receiveTypeList,o=t.goodsItemWidth;e&&i&&2===i.length&&(o=Math.floor((e-20-20-5)/2)),this.setData({receiveTypeWidth:o})},initPageData:function(e,t){var i=this.data.tabType;e||(e=i),e&&"movie"!==e?"celebrity"===e&&(this.fetchCelebrityUserInfo(),this.fetchCelebrityInfo(),this.fetchCelebrityDealList(t),this.fetchMovieShowDate(),this.fetchConditionInfo(),this.fetchCelebrityInstructions(),this.fetchCelebrityBookingActivity()):(this.setDefaultMovie(),this.fetchInstructions(),this.fetchPopularityInlet(),this.fetchGoodsCardList(t))},doBookingRefresh:function(){this.fetchCelebrityDealList(!0)},setDefaultMovie:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,o,r,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.opts,o=i.movieId,r=i.orderId,a=i.noDefault,!r){t.next=3;break}return t.abrupt("return");case 3:if(!a){t.next=6;break}return e.fetchReceiveType(),t.abrupt("return");case 6:if(!o){t.next=10;break}return e.getMovieDetail(o),t.abrupt("return");case 10:return t.next=12,(0,l.getConfigFromMcc)("cloud.cinema.movieId").catch((function(t){return e.reportError(t)}));case 12:if(t.t0=t.sent,t.t0){t.next=15;break}t.t0={};case 15:if(!(s=t.t0)||!s.movieId){t.next=20;break}return e.opts.movieId=s.movieId,e.getMovieDetail(s.movieId),t.abrupt("return");case 20:case"end":return t.stop()}}),t,e)})))()},getMovieDetail:function(e,t){var i=this;this.fetchOtherInfoByMovie(e,t),(0,r.movieDetail)(e).then((function(t){var o=t.imageUrl,r=t.director,a=t.stars,s=t.category;o&&(t.imageUrlSmall=m.img(o,128,180)),s&&(t.category=s.replaceAll(",","/")||""),t.celebrities=r&&a?t.director+"/"+t.stars:""+(t.director||"")+(t.stars||""),i.stats("view","b_movie_8m0ni9pt_mv",{movie_id:e}),i.opts.rankId||i.setData({posterUrl:""}),i.setData({movie:t})})).catch((function(e){i.reportError({message:"无忧云包场 - 首页 - 获取影片信息失败",err:e})}))},fetchOtherInfoByMovie:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];(0,r.postersByMovieId)(e),this.fetchDetailMarquee(e),t&&(this.fetchMovieVersion(e),this.fetchReceiveType(e))},fetchMovieVersion:function(e){var t=this;return new Promise((function(i,o){var a=function(e){var i=t.data,r=i.selectedOptions,a=i.selectParams;r.movieVersion=null,a.movieVersion.options=[],t.setData({selectedOptions:r}),o(e)};(0,r.getDimType)(e).then((function(o){if(o&&o.success){var r=o.data||[],s=t.data,n=s.selectParams,l=s.selectedOptions,d=null,u=null;r&&r.length?1===(d=r.map((function(e){var t=e.code,i=e.name,o=e.icon;return!u&&o&&(u=o),{name:i,id:Number(t)}}))).length&&0===d[0].id?n.movieVersion.disabled=!0:(n.movieVersion.options=d,n.movieVersion.disabled=!1,n.movieVersion.activeId=c.defaultMovieVOp.id):(n.movieVersion.options=[],n.movieVersion.disabled=!0),t.opts.rankId||(l.movieVersion=c.defaultMovieVOp);var h=!1;u&&(m.get("isFirstShowDimType")||(h=!0,m.set("isFirstShowDimType",1))),t.setData({selectParams:n,selectedOptions:l,movieVersionIcon:u,isFirstShowDimType:h},(function(){t.stats("view","b_moviepro_9gqt7fml_mv",{movie_id:e}),i()}))}else a(o.errMsg)})).catch((function(e){t.reportError({message:"无忧云包场 - 首页 - 获取影片版本失败",err:e}),a(e)}))}))},fetchReceiveType:function(e){var t=this;return new Promise((function(i,o){(0,r.getReceiveType)(e).then((function(e){var o=e.data;if(e.success){var r=o||{},a=r.receiveTypeList,s=r.useDetailJumperUrl,n=r.special,l=t.data.selectedOptions,d=c.receiveOptions[0];a&&a.length>0&&(d=a.find((function(e){return e.selected})));var m=!1;d.type===c.orderReceiveType.special&&(m=!0,t.stats("view","b_moviepro_s75s73uu_mv")),t.setData({isShowSpecialDesc:m});var u=(n||{}).useRules,h=(void 0===u?[]:u).map((function(e){var t=e,i="",o=!1;if(e.indexOf("%s")>0){var r=e.split("%s");t=r[0],i=r[1],o=!0}return{desc:e,leftText:t,rightText:i,isShowMovie:o}}));t.setData({receiveTypeList:a,useDetailJumperUrl:s,specialInfo:Object.assign(n||{},{useRules:h}),selectedOptions:Object.assign(l,{receiveType:d})},(function(){t.initReceiveTypeWidth(),t.viewReport(),t.formatServiceList(),i()}))}})).catch((function(e){t.reportError({message:"无忧云包场 - 首页 - 获取包场方式失败",err:e}),o(e)}))}))},fetchGoodsCardList:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this,i=arguments[1],o=arguments[2];e&&this.opts.rankId||(e&&(wx.showLoading({title:"正在加载",mask:!0}),this.setData({loading:!0})),(0,r.getGoodsCardList)(i,o).then((function(e){if(wx.hideLoading(),(e||{}).cards.length>0)return t.preOrder(e);throw new Error("云包场首页套餐信息 /gprice/getGoodsCardList.json 信息为空")})).then((function(e){var i=(e||{}).cards.find((function(e){return e.select}))||{};t.setData({goodsCardInfo:e,selectedGoods:i,loading:!1,exception:{type:0}})})).catch((function(e){t.setData({loading:!1}),wx.hideLoading(),t.setInitStatus(e),t.reportError({message:"无忧云包场 - 首页 - 获取套餐列表失败",err:e})})))},preOrder:function(e){var t=e.cards,i=[];return t.forEach((function(e){var t={dealId:e.dealId,quantity:e.quantity,category:51};i.push(t)})),(0,r.mulSkuPreOrder)(i).then((function(i){if(i){var o=m.getPropSafely("mulSkuPreOrderResultVO.skuPreOrderResultVOMap",i,{}),r=t.map((function(e){var t=e.dealId+"_"+e.quantity,i=o[t]||{},r=i.allNeedPay,a=i.allReducePay,s=i.skuVO.originSellPrice,n=i.totalOriginSellPrice;return e.allNeedPay=Number(r),e.allReducePay=Number(a),e.sellPrice=Number(s),e.payPrice=r,e.totalOriginSellPrice=n,e}));return{tips:e.tips,cards:r}}throw new Error("云包场首页 计算价格 /gprice/mulSkuPreOrder.json 信息为空")}))},fetchInstructions:function(){var e=this;(0,r.getInstructionsV4)().then((function(t){var i=t.serviceList,o=t.serviceJumperUrl,r=void 0===o?"":o,a=t.serviceFullyJumperUrl,s=void 0===a?"":a,n=t.upgradeInfo,c=t.additionList,l=(n||{}).upgradeList;l&&l.length>0&&!m.get("isFirstShowTimeLimit")>0&&(e.setData({isFirstShowTimeLimit:!0}),e.stats("view","b_moviepro_ga3j73k8_mv",{movie_id:e.opts.movieId}),m.set("isFirstShowTimeLimit",1)),e.stats("view","b_movie_3bb9brbr_mv"),e.setData({serviceList:i,serviceJumperUrl:r,serviceFullyJumperUrl:s,upgradeInfo:n,additionList:c},(function(){e.formatServiceList()}))})).catch((function(t){e.reportError({message:"无忧云包场 - 首页 - 获取服务保障失败",err:t})}))},fetchDetailMarquee:function(e){var t=this;this.setData({marqueeList:[]}),(0,r.getDetailMarqueeV2)(e).then((function(e){var i=e.map((function(e){return e.avatar=m.img(e.avatar,52,52),e}));t.setData({marqueeList:i})})).catch((function(e){t.reportError({message:"无忧云包场 - 首页 - 获取跑马灯失败",err:e}),t.setData({marqueeList:[]})}))},fetchCelebritySetting:function(){var e=this;(0,a.getCelebritySetting)().then((function(t){var i=t||{},o=i.success,r=i.data;if(o){var a=(r||{}).displayTab;m.set("_cache_show_tab_template",!!a),a?e.initCelebrityBubbleStatus():e.setData({isShowCelebrityBubble:!1}),e.setData({isShowTabTemplate:!!a})}else e.reportError({message:"影人云包场 - 首页 - 获取tab开关失败",res:t})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取tab开关失败",err:t})}))},fetchCelebrityUserInfo:function(){var e=this;(0,a.getCelebrityUserInfo)().then((function(t){var i=t.nickName;e.setData({celebrityUserInfo:o({},t,{nickName:i||"后援团"})})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取包场人信息失败",err:t})}))},fetchCelebrityInfo:function(){var e=this,t=this.opts,i=t.movieId,o=t.bookingCelebrityId;if(i){var r=this.data.celebrityInfo;if(!r||!r.celebrityName){var s=m.$systemInfo.screenWidth;(0,a.getCelebrityInfo)(i,o).then((function(t){var r=t||{},a=r.success,n=r.data;if(a){var c=n||{},l=c.movieName,d=c.pubDateDesc,u=c.imageUrl,h=c.celebrityName,v=c.roleModifier,p=c.celebrityBigImg,f=c.celebrityAvatar,y=c.celebrityRole,g=c.roleType;if(l){var b={};h&&(b={id:o,celebrityId:o,celebrityName:h,roleType:g,roleModifier:v,celebrityAvatar:f,celebrityBigImg:p,celebrityRole:y,celebrityAvatarUrl:"",celebrityBigImgUrl:""}),f&&(b.celebrityAvatarUrl=m.img(f,120,120)),p&&(b.celebrityBigImgUrl=m.img(p,{w:2*s,e:0,c:0})),e.setData({celebrityMovie:{id:i,movieId:i,movieName:l,pubDateDesc:d,imageUrl:u},celebrityInfo:b})}}else e.reportError({message:"影人云包场 - 首页 - 获取默认影片影人信息失败",res:t})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取默认影片影人信息失败",err:t})}))}}},fetchCelebrityDealList:function(){var e=this,t=this.data,i=t.celebrityMovie,o=t.celebrityInfo,r=this.options,s=r.movieId,c=r.bookingCelebrityId,l=o&&o.id,d=i&&i.movieId;!d&&s&&(d=s),!l&&c&&(l=c),(0,a.getCelebrityDealList)(d,l).then((function(t){var i=t||{},o=i.success,r=i.data;if(!o)return e.reportError({message:"影人云包场 - 首页 - 获取包场方式失败",res:t}),void e.setData({isShowBookingCardError:!0});var a=r||{},s=a.list,c=a.instructionDesc,l={},d=s&&s.map((function(e,t){return 0===t&&(e.select=!0,l=e),e.dealType===n.DEAL_TYPE_MAP.celebrity&&e.ticketNumber<0?e.ticketNumberDesc="--张票":e.dealType===n.DEAL_TYPE_MAP.mysteryBox?e.ticketNumberDesc="自定义票数":e.ticketNumberDesc=e.ticketNumber+"张票",e}))||[];e.setData({loading:!1,bookingCardList:d,selectedBookingType:l,celebrityInstructionDesc:c,isShowBookingCardError:!(d&&d.length>0)})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取包场方式失败",err:t}),e.setData({isShowBookingCardError:!0})}))},fetchMovieShowDate:function(e){var t=this;if(!e||this.checkMovie()){var i=this.opts.movieId,o=this.data.celebrityMovie,r=i;o&&o.movieId&&(r=o.movieId),(0,a.getMovieShowDate)(r).then((function(i){var o=i||{},r=o.selectStartDate,a=o.selectEndDate,s=o.maxSelectDateCount,n=o.timeList,c=r?(0,l.formatDate)(new Date(r),"yyyy-MM-dd"):"",m=a?(0,l.formatDate)(new Date(a),"yyyy-MM-dd"):"",u=!1,h=[],v=n.map((function(e){var t=e.showDateStamp,i=(0,d.formatWeek)(t);return e.week=i,e.monthDesc=(0,l.formatDate)(new Date(t),"MM月dd日"),e.showDateDotDesc=(0,l.formatDate)(new Date(t),"yyyy.MM.dd"),e.showDateDesc===c&&(u=!0),u&&h.push(e),e.showDateDesc===m&&(u=!1),e}));t.setData({bookingShowDate:{maxSelectDateCount:s,dateList:v},selectedBookingDate:h},(function(){e&&t.showBookingDateModal()}))})).catch((function(i){e&&t.toast("网络异常，请稍后重试"),t.reportError({message:"影人云包场 - 首页 - 获取包场日期失败",err:i})}))}else this.toast("请选择包场影片")},fetchConditionInfo:function(){var e=this;(0,a.getConditionInfo)().then((function(t){var i=t||{},o=i.success,r=i.data;if(o){var a=r||{},s=a.bubbleDesc,n=a.showMaxCount,c=a.countList,l=a.conditionInfoList,d=0;if(c&&c.length>0){var m=c.find((function(e){return e.selected}));m&&(d=m.count)}e.setData({bookingShowTime:l,bookingMaxCount:n,bookingShowTimeBubbleDesc:s,bookingTicketCount:c,selectedBookingTicketCount:d})}else e.reportError({message:"影人云包场 - 首页 - 获取开场三合一信息失败",res:t})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取开场三合一信息失败",err:t})}))},fetchCelebrityInstructions:function(){var e=this;(0,a.getCelebrityInstructions)().then((function(t){var i=t||{},o=i.serviceList,r=i.useUrl;e.setData({celebrityServiceList:o,celebrityUseServiceJumperUrl:r})})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取服务说明失败",err:t})}))},fetchCelebrityBookingActivity:function(){var e=this;return(0,a.getDoingActivity)().then((function(t){return(t||{}).doingTaskCount>0&&(e.selectComponent("#celebrityBookingModal").showModal(t),!0)})).catch((function(t){e.reportError({message:"影人云包场 - 首页 - 检测是否有进行中的活动失败",err:t})}))},fetchPopularityInlet:function(){var e=this;this.opts.rankId||(0,r.getPopularityInlet)().then((function(t){t&&e.setCustomNavigation(t)}))},setCustomNavigation:function(e){var t=this,i="right: 222rpx",o=40,r=32,a=26,s=12,n=(m.systemInfoSync()||{}).statusBarHeight;if("function"==typeof wx.getMenuButtonBoundingClientRect){var c=wx.getMenuButtonBoundingClientRect();c&&(c.height&&(r=c.height,o=Math.ceil(1.84*r)),c.top&&(a=c.top,s=45+n-c.top-r/2-9),c.left&&(i="left: "+(c.left-o-6)+"px"))}this.setData({navigationBtns:[{id:1,btnText:"人气榜",extraStyle:"position: absolute; "+i+";top: "+a+"px;box-sizing:border-box;width: "+o+"px;height: "+r+"px;border-radius: 32rpx;display: flex;justify-content:center;align-items:center;border:1rpx solid #E2E2E2;",extraTextStyle:"font-size: 26rpx;color: #222222;font-family: PingFangSC-Regular;",itemClicked:function(){t.stats("b_movie_gs0i7oas_mc"),m.goto(e),t.closeCelebrityBubbleTimer(0)}}],navigationTextStyle:"color: #000000;margin-bottom:"+2*s+"rpx"})},selectedCloudCinemaTab:function(e){var t=this,i=e.currentTarget.dataset.type,o="";"movie"===i?o="无忧云包场":"celebrity"===i&&(o="影人云包场"),this.stats("b_movie_xk9mguxw_mc",{tab:o}),this.setData({tabType:i,isShowCelebrityBubble:!1},(function(){t.initPageData()}))},orderOneMore:function(){var e=this,t=this.data,i=t.selectParams,a=t.receiveTypeList,s=this.opts,n=s.orderId,l=s.movieId;(0,r.retryOrder)(n,l).then((function(t){if(!t)throw new Error("云包场首页再来一单 /api/springfestival/order/retrySubmit.json 信息为空");var r=t.name,s=t.imageUrl,n=t.category,d=t.director,u=t.stars,h=t.pubDesc,v=t.isPreSaleLockBoxMovie,p=t.dealId,f=t.value,y=t.useAreaSetting,g=t.receiveType,b=t.dimType,T=void 0===b?1:b,w=y.type,k=y.list,C={name:r,imageUrl:s,imageUrlSmall:m.img(s,128,180),category:n,celebrities:d&&u?d+"/"+u:""+(d||"")+(u||""),pubDesc:h,movieId:l,isPreSaleLockBoxMovie:v},I=a.find((function(e){return e.type===g}))||a[0],D=c.limitOptions.find((function(e){return e.id===w})),S=i.movieVersion.options||[],_=S.length&&S.find((function(e){return e.id===T}))||c.defaultMovieVOp,M=[],B=[];i.limitType.activeId=D.id,i.movieVersion.activeId=_.id,2===w&&(M=k.map((function(e){return o({},e,{nm:e.cityName,id:e.cityId})}))),3===w&&(B=k.map((function(e){return o({name:e.cinemaName,nm:e.cinemaName,id:e.cinemaId},e,{check:!0})}))),e.fetchGoodsCardList(!1,p,f),e.setData({movie:C,posterUrl:"",selectedOptions:{receiveType:I,limitType:D,movieVersion:_},selectParams:i,selectedCities:M,selectedCinemas:B})})).catch((function(t){e.setInitStatus(t),e.reportError({message:"无忧云包场 - 首页 - 再来一单信息失败",err:t})}))},initCelebrityBubbleStatus:function(){var e=this;m.get("isFirstShowBoardBubble")&&m.remove("isFirstShowBoardBubble"),!m.get("isFirstShowCelebrityBubble")>0&&(this.setData({isShowCelebrityBubble:!0},(function(){e.closeCelebrityBubbleTimer()})),m.set("isFirstShowCelebrityBubble",1))},formatServiceList:function(){var e=this.data,t=e.serviceList,i=(e.selectedOptions||{}).receiveType;if(t&&0!==t.length){var o=[];t.forEach((function(e){var t=(e||{}).receiveTypeList;t&&t.includes(i.type)&&o.push(e)})),this.setData({movieServiceList:o})}},closeCelebrityBubble:function(){this.setData({isShowCelebrityBubble:!1})},closeCelebrityBubbleTimer:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:3;this.celebrityBubbleTimer&&(clearTimeout(this.celebrityBubbleTimer),this.celebrityBubbleTimer=null),this.celebrityBubbleTimer=setTimeout((function(){e.data.isFirstShowTimeLimit||e.setData({isShowCelebrityBubble:!1})}),1e3*t)},selectGoods:function(e){var t=e.currentTarget.dataset,i=t.goods,r=t.index,a=this.data.goodsCardInfo,s=void 0===a?{}:a,n=s.cards.map((function(e,t){return e.select=r===t,e}));this.setData({goodsCardInfo:o({},s,{cards:n}),selectedGoods:i})},selectBookingType:function(e){var t=this,i=e.currentTarget.dataset.item,o=this.data.celebrityInfo,r=!1;if(this.stats("b_movie_pgx0kzfv_mc",{type:i.title}),!(o&&o.id||i.dealType!==n.DEAL_TYPE_MAP.celebrity))return this.stats("b_movie_i69fbyv2_mc"),void this.toast("请选择要助力的影人");i.dealType===n.DEAL_TYPE_MAP.mysteryBox&&(r=!0),this.setData({selectedBookingType:i},(function(){t.setData({isShowBookingTicketCount:r})}))},selectedReceiveType:function(e){var t=this,i=e.currentTarget.dataset.item,o=this.data,r=o.selectedOptions,a=o.specialInfo,s=!1;i.type===c.orderReceiveType.special&&a.specialDesc&&(s=!0),this.stats("b_moviepro_5tnknh89_mc",{type:i.type}),this.setData({isShowSpecialDesc:s,selectedOptions:Object.assign(r,{receiveType:i})},(function(){t.formatServiceList()}))},checkSpecialModal:function(){this.stats("b_moviepro_s75s73uu_mc"),this.specialModalStartTime=+new Date,this.setData({isShowSpecialModal:!0})},closeSpecialModal:function(){var e=(+new Date-this.specialModalStartTime)/1e3;this.stats("view","b_movie_6938cxp3_mv",{viewtime:e}),this.setData({isShowSpecialModal:!1})},enableSelect:function(e){var t=this,i=e.currentTarget.dataset.area,o=this.data.selectParams;this.stats("b_moviepro_9gqt7fml_mc"),"movieVersion"===i&&o.movieVersion.disabled||(o[i].isShow=!0,this.setData({selectParams:o},(function(){t.viewReport()})))},selectCallback:function(t){var i=t.detail,o=i.area,r=i.selectedOption,a=this.data,s=a.selectParams,n=a.selectedOptions,l=a.selectedCities,d=a.selectedCinemas;if(s[o]=Object.assign(s[o],{activeId:r.id,isShow:!1}),"limitType"===o)switch(r.id){case 1:if(l.length>0||d.length>0)return void this.setData({nextOption:1,isShowConfirm:!0});break;case 2:if(d.length>0)return void this.setData({nextOption:2,isShowConfirm:!0});this.gotoCityList();break;case 3:if(l.length>0)return void this.setData({nextOption:3,isShowConfirm:!0});this.gotoCinemaList()}if("movieVersion"===o){var m=r.name;r.id!==c.defaultMovieVOp.id&&(r.name="仅"+m+"可用")}this.stats(u[o],{name:r.title}),this.setData({selectedOptions:Object.assign(n,e({},o,r)),selectParams:s})},closeConfirm:function(){this.setData({isShowConfirm:!1})},confirmClear:function(){var e=this.data,t=e.nextOption,i=e.selectParams,o=e.selectedOptions,r=c.limitOptions.find((function(e){return e.id===t}));switch(i.limitType.isShow=!1,i.limitType.activeId=t,o.limitType=r,this.stats(u.limitType,{name:r.title}),this.setData({selectedCities:[],selectedCinemas:[],isShowConfirm:!1,selectParams:i,selectedOptions:o,nextOption:null}),t){case 2:this.gotoCityList();break;case 3:this.gotoCinemaList()}},closeSelectDialog:function(e){var t=e.detail.area,i=this.data,o=i.selectParams;i.isShowConfirm||(o[t].isShow=!1,this.setData({selectParams:o}))},closeTimeLimit:function(){this.stats("b_moviepro_ga3j73k8_mc",{movie_id:this.opts.movieId}),this.setData({isFirstShowTimeLimit:!1}),this.closeCelebrityBubbleTimer()},checkShowMyCloudCinema:function(){var e=this.data.isCheckMyCloudCinema;this.stats("b_movie_v2dt6h5q_mc",{type:e?0:1}),this.setData({isCheckMyCloudCinema:!e})},showInfoEffectPicture:function(){this.selectComponent("#showMyCloud").handleBottomModalShow()},showMyCloudDetail:function(){this.stats("b_movie_xe6gnivu_mc"),this.selectComponent("#cloudDetailModal").showModal()},showBookingDateModal:function(){var e=this.data,t=e.bookingShowDate,i=e.selectedBookingDate,o=void 0===i?[]:i,r=(t||{}).dateList;this.stats("b_movie_dw21cdv2_mc"),r&&0!==r.length?this.selectComponent("#bookingDateSelect").showModal(t,o):this.fetchMovieShowDate(!0)},onSelectedBookingDate:function(e){var t=e.detail.selectedDate;this.setData({selectedBookingDate:t}),this.selectComponent("#bookingDateSelect").closeBottomModal()},showCelebrityModal:function(){var e=this.data,t=e.celebrityMovie,i=e.celebrityInfo,o=e.cacheCelebrityMovieList,r=e.catchCelebrityMovieListTimestamp;this.stats("b_movie_il836os5_mc"),this.selectComponent("#celebrityMovieSelect").showModal(t,i,o,r)},onSelectedCelebrity:function(e){var t=this,i=e.detail,o=i.movieInfo,r=i.celebrityInfo,a=i.movieList,s=i.catchMovieListTimestamp;this.setData({celebrityMovie:o,celebrityInfo:r,cacheCelebrityMovieList:a,catchCelebrityMovieListTimestamp:s},(function(){t.resetCelebrityCloudCinemaInfo(),t.fetchCelebrityDealList(),t.fetchMovieShowDate()})),this.selectComponent("#celebrityMovieSelect").closeBottomModal()},resetCelebrityCloudCinemaInfo:function(){this.setData({selectedBookingType:{},selectedBookingDate:[],bookingMaxCount:5,selectedBookingNum:1,selectedBookingStartTime:2,selectedCelebrityThemeType:"movie",celebrityMoviePosterUrl:""})},checkMovie:function(){var e=this.data,t=e.tabType,i=e.movie,o=e.celebrityMovie;return"movie"===t?!!i.name:"celebrity"===t&&!!o.movieName},checkCelebrity:function(){return!!this.data.celebrityInfo.celebrityName},showCelebrityBookingExplain:function(){var e=this.data,t=e.isShowBookingExplainBubble,i=e.celebrityInstructionDesc;this.stats("b_movie_ewzjl6jh_mc"),i&&this.setData({isShowBookingExplainBubble:!t})},changeBookingNum:function(e){var t=e.currentTarget.dataset.type,i=this.data,o=i.selectedBookingNum,r=i.bookingMaxCount;if("add"===t){if(o>=r)return void this.toast("最多包"+r+"场");o++}else if("subtract"===t){if(o<=1)return void this.toast("最少包1场");o--}this.stats("b_movie_3hhni3pr_mc"),this.setData({selectedBookingNum:o})},showStartTimeBubble:function(){var e=this.data.isShowBookingShowTimeBubble;this.setData({isShowBookingShowTimeBubble:!e})},changeBookingStartTime:function(e){var t=e.currentTarget.dataset.type;this.stats("b_movie_azckvs42_mc"),this.setData({selectedBookingStartTime:t})},refreshBookingTicketCount:function(){this.fetchConditionInfo()},changeBookingTicketCount:function(e){var t=e.currentTarget.dataset.num;this.stats("b_movie_dn8f5mo9_mc"),this.setData({selectedBookingTicketCount:t})},gotoUseDetail:function(){var e=this.data.useDetailJumperUrl;this.stats("b_moviepro_j01ruphc_mc"),m.goto(e)},gotoEditPoster:function(){if(this.checkMovie()){this.stats("b_movie_sqhmftfb_mc");var e=this.data,t=e.movie,i=e.selectedGoods,o=e.selectedOptions,r=e.isFirstTime,a=e.posterUrl,s=e.selectedThemeType,n=o||{},l=n.movieVersion,d=n.receiveType,m=n.limitType,u=this,h=l&&l.id||c.defaultMovieVOp.id,v=c.movieVersionTipMap[h],p="seatAmount="+i.quantity+"&limitType="+m.id+"&isFirstTime="+(r?"first":"other")+"&dimTypeDesc="+v+"&selectedThemeType="+s+"&receiveType="+d.type;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/edit-poster?movieId="+t.movieId+"&"+p,events:{updateUserInfo:function(e){u.setData({userInfo:{nickName:e.nickName,avatar:e.avatar},isShowAvatar:e.isShowAvatar,isShowSeatNum:e.isShowSeatNum,posterUrl:e.posterUrl,isFirstTime:!1,isShowLogo:e.isShowLogo,companyLogoUrl:e.companyLogoUrl,invitationMsg:e.invitationMsg,selectedThemeType:e.selectedThemeType})}},success:function(e){e.eventChannel.emit("initPosterUrl",{initPosterUrl:a})}})}else this.toast("请选择包场影片")},gotoMovieList:function(){if(!this.opts.rankId){this.stats("b_movie_v7e57bc2_mc");var e=this.data.movie,o=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/movie-list?selectedId="+e.movieId,events:{updateMovieInfo:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var s,n,c,l,d,u,h,v,p,f,y;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.nm,n=e.id,c=e.img,l=e.descArr,t.next=3,(0,r.isPreLockBox)(n).catch((function(e){a.reportError({message:"无忧云包场 - 首页 - 获取超前点映失败",err:e})}));case 3:d=t.sent,u=d.isPreSaleLockBoxMovie,h=i(l,3),v=h[0],p=h[1],f=h[2],o.fetchOtherInfoByMovie(n),o.opts.movieId=n,y={name:s,imageUrl:c,imageUrlSmall:m.img(c,128,180),category:v,celebrities:p,pubDesc:f,movieId:n,isPreSaleLockBoxMovie:u},o.setData({movie:y,posterUrl:""});case 10:case"end":return t.stop()}}),t,a)})))()}}})}},gotoScaleInfo:function(){this.stats("b_movie_zx7ptm9h_mc");var e=this.data.selectedGoods||{},t=e.sellPrice,i=e.quantity,o=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/scale-info?price="+t+"&quantity="+i,events:{updateScaleInfo:function(e){var t=e.quantity,i=e.dealId;o.fetchGoodsCardList(!1,i,t)}}})},gotoCityList:function(){var e=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/city-list",events:{updateCityList:function(t){e.setData({selectedCities:Object.values(t.checkedCityMap)})}},success:function(t){var i=e.data.selectedCities,o={};i.forEach((function(e){o[e.id]=e})),t.eventChannel.emit("initCityList",{checkedCityMap:o})}})},gotoCinemaList:function(){var e=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/cinema-list",events:{updateCinemaList:function(t){e.setData({selectedCinemas:t.selectCinemaList})}},success:function(t){var i=e.data.selectedCinemas;t.eventChannel.emit("initCinemaList",{selectedCinemas:i})}})},gotoOrderList:function(){this.stats("b_movie_vaxfhrmr_mc");var e=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/order-list",events:{orderOneMore:function(i){var o=this,r=i.orderId,a=i.movieId;e.opts.orderId=r,e.opts.movieId=a,delete e.opts.poiId,e.setData({isFirstTime:!0}),m.checkLogin(t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.getMovieDetail(a,!1),Promise.all([e.fetchMovieVersion(a),e.fetchReceiveType(a)]).then((function(){e.orderOneMore()})).catch((function(t){e.orderOneMore()}));case 2:case"end":return t.stop()}}),t,o)}))))}}})},gotoServiceExplain:function(){var e=this.data,t=e.selectedOptions,i=e.serviceJumperUrl,o=e.serviceFullyJumperUrl,r=(t||{}).receiveType,a=i;r&&r.type===c.orderReceiveType.timeLimit&&(a=o),this.stats("b_movie_fjjrgmis_mc"),m.goto(a)},gotoPay:function(e){var i=this;return t(regeneratorRuntime.mark((function e(){var t,o,a,s,n,l,d,m,u,h,v,p,f,y,g,b,T,w,k,C,I,D,S,_,M,B,x,L,O,P,U;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i.checkMovie()){e.next=3;break}return i.toast("请选择包场影片"),e.abrupt("return");case 3:if(t=i.data,o=t.selectedGoods,a=t.movie,s=t.selectedOptions,n=t.userInfo,l=t.isShowAvatar,d=t.isShowSeatNum,m=t.posterUrl,u=t.selectedCities,h=t.selectedCinemas,v=t.isCheckMyCloudCinema,p=t.isShowLogo,f=t.companyLogoUrl,y=t.invitationMsg,g=t.selectedThemeType,b=n.nickName,T=n.avatar,w=o.dealId,k=o.quantity,C=o.allNeedPay,null!==s.receiveType){e.next=10;break}return i.toast("请选择好友领取方式"),e.abrupt("return");case 10:if(a.movieId){e.next=13;break}return i.toast("请选择包场影片"),e.abrupt("return");case 13:return w&&k||i.toast("请选择包场套餐"),i.stats("b_movie_692kb2aw_mc"),I=s.limitType.id,D=m||a.imageUrl,S={movieId:a.movieId,nickname:b,avatarUrl:T,showAvatar:l,showCount:d,posterUrl:D,showStatus:v,showCompanyLogo:p?1:0,companyLogoUrl:f||"",invitationMsg:y||"",skinTheme:g},e.next=20,(0,r.orderCheck)(S).catch((function(e){i.reportError({message:"无忧云包场 - 首页 - orderCheck失败",err:e})}));case 20:if(e.t0=e.sent,e.t0){e.next=23;break}e.t0={};case 23:if(_=e.t0,M=_.success,B=_.data,x=_.errMsg,M){e.next=30;break}return i.toast(x||"网络异常，请稍后重试"),e.abrupt("return");case 30:L=(B||{}).helpUserRelationMaterialId,O=[],2===I&&u.length>0?u.forEach((function(e){var t=e.id,i=e.nm;O.push({cityName:i,cityId:t})})):3===I&&h.length>0&&h.forEach((function(e){var t=e.cityId,i=e.cityName,o=e.id,r=e.nm,a=e.address;O.push({cityId:t,cityName:i,cinemaId:o,cinemaName:r,address:a})})),P=s.movieVersion?s.movieVersion.id:c.defaultMovieVOp.id,U={dealId:w,quantity:k,allNeedPay:C,movieId:a.movieId,movieName:a.name,helpUserRelationMaterialId:L,receiveType:s.receiveType.type,limitType:I,limitContent:JSON.stringify(O),seatAmount:k,dimType:P,dimTypeDesc:c.movieVersionTipMap[P||0],rankId:i.opts.rankId||""},wx.showLoading({title:"下单支付中",mask:!0}),(0,r.submitSellOrder)(U).then((function(e){wx.hideLoading()})).catch((function(e){wx.hideLoading(),"requestPayment:fail cancel"===e.errMsg?i.toast("支付失败"):i.toast("下单失败")}));case 37:case"end":return e.stop()}}),e,i)})))()},onHandleHelp:function(e){var t=e.detail.item,i=this.data.movie;this.selectComponent("#helpDetailModal").showModal(o({},t,{movieName:i.name,movieId:i.movieId}))},gotoHelp:function(e){var t=e.detail.item||{},i=t.name,o=t.rankId,r=t.avatar;this.selectComponent("#cloudDetailModal").closeBottomModal(),this.selectComponent("#helpDetailModal").closeBottomModal();var a=this.data,s=a.movie,n=a.selectedGoods,c=a.selectedOptions,l=a.isShowSeatNum,d=a.posterUrl,m=n.dealId,u=n.quantity,h=c||{},v=h.movieVersion,p=h.limitType;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/index?movieId="+s.movieId+"&rankId="+o,events:{},success:function(e){var t={helpInfo:{helpName:i,helpAvatar:r},isShowSeatNum:l,posterUrl:d,limitType:p,dealId:m,quantity:u,movieVersion:v};e.eventChannel.emit("initHelpData",t)}})},gotoCity:function(){this.stats("b_movie_ul19ie0d_mc"),m.goto("/pages/citys/citys?storageKey=cloud-cinema-city")},gotoCelebrityEditPoster:function(){var e=this.data,t=e.celebrityUserInfo,i=e.celebrityMovie,o=e.celebrityInfo,r=e.selectedCelebrityThemeType,a=e.celebrityMoviePosterUrl,s=e.selectedBookingType,c=e.selectedBookingNum,l=e.selectedBookingTicketCount;if(this.stats("b_movie_2h691iq4_mc"),this.checkMovie())if(this.checkCelebrity())if(s&&s.id){var d=c*s.ticketNumber;s.dealType===n.DEAL_TYPE_MAP.mysteryBox&&(d=c*l);var m="/pages/xuanfa/celebrity/edit-poster?movieId="+i.id+"&celebrityId="+o.id;(a||i.imageUrl)&&(m=m+"&celebrityMoviePosterUrl="+(a||i.imageUrl));var u=this;wx.navigateTo({url:m,events:{updateUserInfo:function(e){u.setData({selectedCelebrityThemeType:e.selectedThemeType,celebrityUserInfo:{nickName:e.userName,greetings:e.greetings},celebrityMoviePosterUrl:e.celebrityMoviePosterUrl})}},success:function(e){e.eventChannel.emit("initCelebrityInfo",{selectedThemeType:r,celebrityMoviePosterUrl:a||i.imageUrl,selectedBookingType:s,selectedBookingNum:c,selectedBookingTicket:d,nickName:t.nickName||"后援团",greetings:t.greetings})}})}else this.toast("请选择包场类型");else this.toast("请选择要助力的影人");else this.toast("请选择包场影片")},gotoCelebrityOrderList:function(){this.stats("b_movie_kginphya_mc"),m.goto("/pages/xuanfa/celebrity/order-list")},gotoCelebrityOrder:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,o,r,s,c,l,d,u,h,v,p,f,y,g,b,T,w,k,C,I,D,S,_,M,B,x;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.stats("b_movie_x7yucs4r_mc"),e.checkCelebrity()){t.next=4;break}return e.toast("请选择要助力的影人"),t.abrupt("return");case 4:if(i=e.data,o=i.celebrityUserInfo,r=i.city,s=i.celebrityMovie,c=i.celebrityInfo,l=i.selectedBookingType,d=i.selectedBookingDate,u=i.selectedBookingNum,h=i.selectedBookingStartTime,v=i.selectedBookingTicketCount,p=i.selectedCelebrityThemeType,l&&l.id){t.next=9;break}return e.toast("请选择包场类型"),t.abrupt("return");case 9:if(r&&r.id){t.next=12;break}return e.toast("请选择包场城市"),t.abrupt("return");case 12:return t.next=14,e.fetchCelebrityBookingActivity().catch((function(t){e.reportError({message:"影人云包场 - 首页 - 获取进行中活动信息失败",err:t})}));case 14:if(!t.sent){t.next=17;break}return t.abrupt("return");case 17:f="movie",l.dealType===n.DEAL_TYPE_MAP.mysteryBox?f="mystery-box":p&&(f=p),y=o.greetings,g=o.nickName,b=s.id,T=s.imageUrl,w=s.movieName,k=c.id,C=c.celebrityName,I=c.celebrityAvatar,D=c.celebrityRole,S=c.roleType,_=y,y||(_="祝"+C+"电影《"+w+"》票房大卖").length>20&&((_="祝"+C+"电影票房大卖").length>20&&(_="祝电影票房大卖")),M=d[0].showDateStamp,B=d[d.length-1].showDateStamp,x={movieId:b,celebrityId:k,celebrityName:C,celebrityAvatar:I,roleId:S,roleName:D,dealId:l.id,cityId:r.id,cityName:r.nm,showDateStart:M,showDateEnd:B,showNum:u,perShowTicketCount:v||0,showTimeType:h,receiveType:1,greetings:_,posterUrl:T,nickName:g||"后援团",shareType:n.ORDER_SHARE_TYPE[f]},wx.showLoading({mask:!0}),(0,a.gotoCelebrityNext)(x).then((function(t){wx.hideLoading();var i=t||{},o=i.success,r=i.data,a=i.code,s=i.errMsg;if(!o){var n="网络开小差了，请稍后重试";return 15000011!==a&&15000010!==a&&15000007!==a||(n=s),e.toast(n),void e.reportError({message:"影人云包场 - 首页 - 去巡场失败",res:t})}var c=(r||{}).activityCode;if(c){var d="activityCode="+c+"&dealId="+l.id+"&ticketNumber="+u;m.goto("/pages/xuanfa/celebrity/order-page?"+d)}})).catch((function(t){wx.hideLoading(),e.toast("网络开小差了，请稍后重试"),e.reportError({message:"影人云包场 - 首页 - 去巡场失败",err:t})}));case 29:case"end":return t.stop()}}),t,e)})))()},gotoCelebrityServiceExplain:function(e){var t=e.currentTarget.dataset.url;this.stats("b_movie_udd2wt91_mc"),m.goto(t)},setInitStatus:function(e){e&&this.setData({exception:{type:2}})},refreshPageData:function(){this.initPageData()},onShow:function(){var e=this;(0,r.getUserInfo)().then((function(t){if(t){var i=t.avatar,r=t.showAvatar,a=t.showCompanyLogo,n=t.companyLogoUrl,c=t.invitationMsg,l=t.skinTheme,d=(t.skins||{}).skinBubble,u=m.img(i,{w:54,h:54,l:0})||s.defaultAvatarUrl;e.setData({userInfo:o({},t,{avatarUrl:u}),isShowAvatar:r,isShowLogo:!!a,companyLogoUrl:n,invitationMsg:c,skinBubble:d,selectedThemeType:l})}}));var t=m.get("cloud-cinema-city")||{};t.id&&t.id!==this.data.city.id&&this.setData({city:t})}};m.MoviePage(v)}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/index.js'});require("pages/xuanfa/cloud-cinema/index.js");$gwx42_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_14 || [];
function gz$gwx42_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'movie-item'])
Z([3,'selectMovie'])
Z([a,[3,'movie-item '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'movie']],[3,'id']]],[1,'selected'],[1,'']]])
Z([3,'b_movie_tj01wyaj_mc'])
Z([[7],[3,'movie']])
Z([3,'b_movie_tj01wyaj_mv'])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'{ movie_id: movie.id  }'])
Z([[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'movie']],[3,'id']]])
Z([[6],[[7],[3,'movie']],[3,'haveDiscount']])
Z([3,'select-movie'])
Z([[2,'!'],[[7],[3,'isSearch']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearch']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'movie-list'])
Z([[2,'>'],[[6],[[7],[3,'movieList']],[3,'length']],[1,0]])
Z([[7],[3,'movieList']])
Z([3,'index'])
Z([[9],[[9],[[8],'movie',[[7],[3,'item']]],[[8],'selectedId',[[7],[3,'selectedId']]]],[[8],'checkIcon',[[7],[3,'checkIcon']]]])
Z(z[4])
Z([[7],[3,'isSearch']])
Z([3,'searched-movie-list'])
Z([[2,'>'],[[6],[[7],[3,'searchedMovieList']],[3,'length']],[1,0]])
Z([[7],[3,'searchedMovieList']])
Z(z[20])
Z(z[21])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_14=true;
var x=['./pages/xuanfa/cloud-cinema/movie-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["movie-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_14_1()
var b=x[0]+':movie-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/cloud-cinema/movie-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',5,'class',1,'data-bid',2,'data-movie',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,12,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_14_1()
var xSM=e_[x[0]].j
var oTM=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,oTM)
var fUM=_n('view')
_rz(z,fUM,'class',14,e,s,gg)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,15,e,s,gg)){cVM.wxVkey=1
}
var hWM=_v()
_(fUM,hWM)
if(_oz(z,16,e,s,gg)){hWM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',17,e,s,gg)
var cYM=_v()
_(oXM,cYM)
if(_oz(z,18,e,s,gg)){cYM.wxVkey=1
var oZM=_v()
_(cYM,oZM)
var l1M=function(t3M,a2M,e4M,gg){
var o6M=_v()
_(e4M,o6M)
var x7M=_oz(z,22,t3M,a2M,gg)
var o8M=_gd(x[0],x7M,e_,d_)
if(o8M){
var f9M=_1z(z,21,t3M,a2M,gg) || {}
var cur_globalf=gg.f
o6M.wxXCkey=3
o8M(f9M,f9M,o6M,gg)
gg.f=cur_globalf
}
else _w(x7M,x[0],1,1525)
return e4M
}
oZM.wxXCkey=2
_2z(z,19,l1M,e,s,gg,oZM,'item','index','index')
}
else{cYM.wxVkey=2
}
cYM.wxXCkey=1
_(hWM,oXM)
}
else if(_oz(z,23,e,s,gg)){hWM.wxVkey=2
var c0M=_n('view')
_rz(z,c0M,'class',24,e,s,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,25,e,s,gg)){hAN.wxVkey=1
var oBN=_v()
_(hAN,oBN)
var cCN=function(lEN,oDN,aFN,gg){
var eHN=_v()
_(aFN,eHN)
var bIN=_oz(z,29,lEN,oDN,gg)
var oJN=_gd(x[0],bIN,e_,d_)
if(oJN){
var xKN=_1z(z,28,lEN,oDN,gg) || {}
var cur_globalf=gg.f
eHN.wxXCkey=3
oJN(xKN,xKN,eHN,gg)
gg.f=cur_globalf
}
else _w(bIN,x[0],1,2053)
return aFN
}
oBN.wxXCkey=2
_2z(z,26,cCN,e,s,gg,oBN,'item','index','index')
}
else{hAN.wxVkey=2
}
hAN.wxXCkey=1
_(hWM,c0M)
}
cVM.wxXCkey=1
hWM.wxXCkey=1
_(r,fUM)
_ic(x[1],e_,x[0],e,s,r,gg);
xSM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.wxml'] = [$gwx42_XC_14, './pages/xuanfa/cloud-cinema/movie-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.wxml'] = $gwx42_XC_14( './pages/xuanfa/cloud-cinema/movie-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/movie-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/movie-list.js";define("pages/xuanfa/cloud-cinema/movie-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(r,a){try{var o=e[r](a),s=o.value}catch(t){return void i(t)}if(!o.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}var e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],n=!0,r=!1,a=void 0;try{for(var o,s=t[Symbol.iterator]();!(n=(o=s.next()).done)&&(i.push(o.value),!e||i.length!==e);n=!0);}catch(t){r=!0,a=t}finally{try{!n&&s.return&&s.return()}finally{if(r)throw a}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../../../scripts/movie"),n=require("../constant/_image"),r=require("../constant/_index"),a=require("../_cloud-cinema"),o=require("../../../scripts/utils"),s=getApp();s.MoviePage({val_cid:"c_movie_g4fw3xea",data:{hotList:[],tabs:r.tabs,activeTab:r.tabs[0].id,selectedId:null,searchIcon:n.searchIcon,checkIcon:n.checkIcon,noThingIcon:n.noThingIcon,isSearch:!1,movieList:[],searchedMovieList:[],loading:!0,exception:{type:0}},onLoad:function(t){var e=t.selectedId,i=t.pageType;this.pageType=i,this.setData({activeTab:r.tabs[0].id,selectedId:parseInt(e)}),this.initHotMovieList(),this.handleInput=(0,o.debounce)(this.handleInput.bind(this),500)},initHotMovieList:function(){var n=this;return t(regeneratorRuntime.mark((function t(){var a,o,s,c,u,v,d,h,m;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=!1,Number(n.pageType)!==r.subType.spring_festival||n.movieRelationDealActivity||(a=!0),wx.showLoading({title:"正在加载",mask:!0}),n.setData({loading:!0}),t.next=6,Promise.all(a?[(0,i.hotV4)(),n.getMovieActivity()]:[(0,i.hotV4)()]).then((function(t){return wx.hideLoading(),n.setData({loading:!1}),t})).catch((function(t){wx.hideLoading(),n.reportError(t),n.setData({loading:!1}),n.setInitStatus(t)}));case 6:if(t.t0=t.sent,t.t0){t.next=9;break}t.t0={};case 9:o=t.t0,s=e(o,1),c=s[0],u=c.hot,v=void 0===u?[]:u,d=c.movieIds,h=void 0===d?[]:d,m=n.formatMovieData(v),h.splice(0,10),n.setData({movieList:m,movieIds:h});case 16:case"end":return t.stop()}}),t,n)})))()},initComingMovieList:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,n,r,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"正在加载",mask:!0}),e.setData({loading:!0}),t.next=4,(0,a.getComingMovies)().then((function(t){return e.setData({loading:!1}),wx.hideLoading(),t})).catch((function(t){e.reportError(t),wx.hideLoading(),e.setData({loading:!1}),e.setInitStatus(t)}));case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:i=t.t0,n=i.coming,r=void 0===n?[]:n,o=i.movieIds,s=void 0===o?[]:o,c=e.formatMovieData(r),s.splice(0,10),e.setData({movieList:c,movieIds:s});case 12:case"end":return t.stop()}}),t,e)})))()},getMovieActivity:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.movieActivity)();case 2:(i=t.sent)&&(n=i.movieRelationDealActivity,e.movieRelationDealActivity=n);case 4:case"end":return t.stop()}}),t,e)})))()},formatMovieData:function(t){var e=this;return!t||t.length<=0?[]:(t.forEach((function(t){var i=t.cat,n=t.star,r=t.dir,a=t.pubDesc,o=t.id,c=[],u=i&&i.replaceAll(",","/")||"",v=n&&n.replaceAll(",","、")||"";c.push(u),c.push(n&&r?r+"/"+v:""+(r||"")+v),c.push(a),t.descArr=c,t.img=s.img(t.img,128,180),e.movieRelationDealActivity&&e.movieRelationDealActivity[o]&&(t.haveDiscount=1)})),t)},formatSearchedMovieData:function(t){return!t||t.length<=0?[]:(t.forEach((function(t){var e=t.name,i=t.movieId,n=t.category,r=t.stars,a=t.director,o=t.pubDesc,c=t.imageUrl,u=[];u.push(n),u.push(r&&a?a+"/"+r:""+(a||"")+(r||"")),u.push(o),t.descArr=u,t.img=s.img(c,128,180),t.nm=e,t.id=i})),t)},toggleTab:function(t){var e=t.currentTarget.dataset.id;e===r.tabs[0].id?this.initHotMovieList():this.initComingMovieList(),this.setData({activeTab:e,movieIds:[]})},selectMovie:function(t){var e=t.currentTarget.dataset.movie;this.setData({selectedId:e.id}),this.getOpenerEventChannel().emit("updateMovieInfo",e),wx.navigateBack()},onReachBottom:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,a,o,s,c,u,v;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,r=n.movieIds,a=n.movieList,o=r.splice(0,9),t.next=4,(0,i.moreHotList)(o).catch((function(t){return e.reportError(t)}));case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:s=t.t0,c=s.movies,u=void 0===c?[]:c,v=e.formatMovieData(u),e.setData({movieIds:r,movieList:a.concat(v)});case 11:case"end":return t.stop()}}),t,e)})))()},handleInput:function(e){var i=this;return t(regeneratorRuntime.mark((function t(){var n,r,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.detail.value,t.next=3,(0,a.searchMovie)(n);case 3:r=t.sent,o=i.formatSearchedMovieData(r),i.setData({isSearch:n.length>0,searchedMovieList:o});case 6:case"end":return t.stop()}}),t,i)})))()},setInitStatus:function(t){t&&this.setData({exception:{type:2}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/movie-list.js'});require("pages/xuanfa/cloud-cinema/movie-list.js");$gwx42_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_15 || [];
function gz$gwx42_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pageClick'])
Z([a,[3,'page-container '],[[7],[3,'widthStyle']]])
Z([[6],[[7],[3,'orderDetail']],[3,'showPayInfo']])
Z([[6],[[7],[3,'orderDetail']],[3,'showPayFail']])
Z([[6],[[7],[3,'orderDetail']],[3,'showRefunding']])
Z([[6],[[7],[3,'orderDetail']],[3,'showRefundFail']])
Z([[7],[3,'showCouponNum']])
Z([3,'gotoJumpUrl'])
Z([3,'coupon-info-wrapper'])
Z([[6],[[7],[3,'coupon']],[3,'receiveEndTime']])
Z([3,'coupon-info'])
Z([[6],[[7],[3,'coupon']],[3,'infoList']])
Z([3,'index'])
Z([3,'coupon-item'])
Z([3,'clickUsedCountIcon'])
Z([3,'coupon-name-wrapper'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'已购票']],[[6],[[7],[3,'coupon']],[3,'showUsedCountDesc']]])
Z([[7],[3,'showUsedCountDialog']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'已购票']],[[6],[[7],[3,'coupon']],[3,'limitTimeCouponCount']]])
Z(z[17])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'showTransferDesc']],[[6],[[7],[3,'orderDetail']],[3,'chiefBonusManualSuccessTxt']]])
Z([[6],[[7],[3,'orderDetail']],[3,'chiefBonusManualSuccessIcon']])
Z([[6],[[7],[3,'coupon']],[3,'extendInfoDesc']])
Z([3,'showRefundDetail'])
Z([3,'extend-wrapper'])
Z([[6],[[7],[3,'coupon']],[3,'haveRefundFlow']])
Z(z[12])
Z([3,'item'])
Z([[7],[3,'infoList']])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'action']])
Z([3,'item-wrapper'])
Z(z[30])
Z([[6],[[7],[3,'invoice']],[3,'showInvoiceInfo']])
Z([3,'gotoInvoice'])
Z([3,'invoice-info-wrapper'])
Z([3,'clickInvoiceIcon'])
Z([3,'exclamation-mark-wrapper'])
Z([[7],[3,'showInvoiceDialog']])
Z([[6],[[7],[3,'invoice']],[3,'jumpUrl']])
Z(z[38])
Z([[6],[[7],[3,'orderDetail']],[3,'showServiceInfo']])
Z([[10],[[7],[3,'AdBanner']]])
Z([3,'ad-banner'])
Z([a,[3,'btn-info-wrapper '],[[2,'?:'],[[7],[3,'showBtn']],[1,''],[1,'noBg']]])
Z([[7],[3,'showPayButton']])
Z([[7],[3,'showTransferButton']])
Z([[7],[3,'showShareButton']])
Z([[7],[3,'showAgainButton']])
Z([3,'fetchOrderDetail'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[51])
Z([3,'showCinemaDialog'])
Z([[2,'||'],[[6],[[7],[3,'useAreaSetting']],[3,'cinemaList']],[[4],[[5]]]])
Z([[7],[3,'showCinemaDialog']])
Z([3,'showCityDialog'])
Z([[2,'||'],[[6],[[7],[3,'useAreaSetting']],[3,'cityList']],[[4],[[5]]]])
Z([[7],[3,'showCityDialog']])
Z([3,'refundDetailModal'])
Z([[7],[3,'refund']])
Z([3,'onManualConversion'])
Z([3,'transferCouponModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_15=true;
var x=['./pages/xuanfa/cloud-cinema/order-detail.wxml','/tpl/ad-banner.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_15_1()
var fMN=e_[x[0]].i
var cNN=e_[x[0]].j
_ai(fMN,x[1],e_,x[0],1,1)
var hON=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,2,e,s,gg)){oPN.wxVkey=1
}
var cQN=_v()
_(hON,cQN)
if(_oz(z,3,e,s,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(hON,oRN)
if(_oz(z,4,e,s,gg)){oRN.wxVkey=1
}
var lSN=_v()
_(hON,lSN)
if(_oz(z,5,e,s,gg)){lSN.wxVkey=1
}
var aTN=_v()
_(hON,aTN)
if(_oz(z,6,e,s,gg)){aTN.wxVkey=1
var bWN=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,9,e,s,gg)){oXN.wxVkey=1
}
var oZN=_n('view')
_rz(z,oZN,'class',10,e,s,gg)
var c2N=_v()
_(oZN,c2N)
var h3N=function(c5N,o4N,o6N,gg){
var a8N=_n('view')
_rz(z,a8N,'class',13,c5N,o4N,gg)
var e0N=_mz(z,'view',['catch:tap',14,'class',1],[],c5N,o4N,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,16,c5N,o4N,gg)){bAO.wxVkey=1
var oBO=_v()
_(bAO,oBO)
if(_oz(z,17,c5N,o4N,gg)){oBO.wxVkey=1
}
oBO.wxXCkey=1
}
bAO.wxXCkey=1
_(a8N,e0N)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,18,c5N,o4N,gg)){t9N.wxVkey=1
}
t9N.wxXCkey=1
_(o6N,a8N)
return o6N
}
c2N.wxXCkey=2
_2z(z,11,h3N,e,s,gg,c2N,'item','index','index')
var f1N=_v()
_(oZN,f1N)
if(_oz(z,19,e,s,gg)){f1N.wxVkey=1
}
f1N.wxXCkey=1
_(bWN,oZN)
var xYN=_v()
_(bWN,xYN)
if(_oz(z,20,e,s,gg)){xYN.wxVkey=1
var xCO=_v()
_(xYN,xCO)
if(_oz(z,21,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
}
else if(_oz(z,22,e,s,gg)){xYN.wxVkey=2
var oDO=_mz(z,'view',['catch:tap',23,'class',1],[],e,s,gg)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,25,e,s,gg)){fEO.wxVkey=1
}
fEO.wxXCkey=1
_(xYN,oDO)
}
oXN.wxXCkey=1
xYN.wxXCkey=1
_(aTN,bWN)
}
var cFO=_v()
_(hON,cFO)
var hGO=function(cIO,oHO,oJO,gg){
var aLO=_mz(z,'view',['bindtap',30,'class',1],[],cIO,oHO,gg)
var tMO=_v()
_(aLO,tMO)
if(_oz(z,32,cIO,oHO,gg)){tMO.wxVkey=1
}
tMO.wxXCkey=1
_(oJO,aLO)
return oJO
}
cFO.wxXCkey=2
_2z(z,28,hGO,e,s,gg,cFO,'item','index','index')
var tUN=_v()
_(hON,tUN)
if(_oz(z,33,e,s,gg)){tUN.wxVkey=1
var eNO=_mz(z,'view',['bind:tap',34,'class',1],[],e,s,gg)
var xQO=_mz(z,'view',['catch:tap',36,'class',1],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,38,e,s,gg)){oRO.wxVkey=1
}
oRO.wxXCkey=1
_(eNO,xQO)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,39,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,40,e,s,gg)){oPO.wxVkey=1
}
bOO.wxXCkey=1
oPO.wxXCkey=1
_(tUN,eNO)
}
var eVN=_v()
_(hON,eVN)
if(_oz(z,41,e,s,gg)){eVN.wxVkey=1
}
var fSO=_v()
_(hON,fSO)
var cTO=_oz(z,43,e,s,gg)
var hUO=_gd(x[0],cTO,e_,d_)
if(hUO){
var oVO=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
fSO.wxXCkey=3
hUO(oVO,oVO,fSO,gg)
gg.f=cur_globalf
}
else _w(cTO,x[0],1,5690)
var cWO=_n('view')
_rz(z,cWO,'class',44,e,s,gg)
var oXO=_v()
_(cWO,oXO)
if(_oz(z,45,e,s,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(cWO,lYO)
if(_oz(z,46,e,s,gg)){lYO.wxVkey=1
}
var aZO=_v()
_(cWO,aZO)
if(_oz(z,47,e,s,gg)){aZO.wxVkey=1
}
var t1O=_v()
_(cWO,t1O)
if(_oz(z,48,e,s,gg)){t1O.wxVkey=1
}
oXO.wxXCkey=1
lYO.wxXCkey=1
aZO.wxXCkey=1
t1O.wxXCkey=1
_(hON,cWO)
var e2O=_mz(z,'exception',['bindrefresh',49,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(hON,e2O)
var b3O=_mz(z,'selected-cinema',['bind:closeSelectDialog',53,'cinemas',1,'isShow',2],[],e,s,gg)
_(hON,b3O)
var o4O=_mz(z,'selected-city',['bind:closeSelectDialog',56,'cities',1,'isShow',2],[],e,s,gg)
_(hON,o4O)
var x5O=_mz(z,'refund-detail',['id',59,'refund',1],[],e,s,gg)
_(hON,x5O)
var o6O=_mz(z,'transfer-coupon-modal',['bind:onManualConversion',61,'id',1],[],e,s,gg)
_(hON,o6O)
oPN.wxXCkey=1
cQN.wxXCkey=1
oRN.wxXCkey=1
lSN.wxXCkey=1
aTN.wxXCkey=1
tUN.wxXCkey=1
eVN.wxXCkey=1
_(r,hON)
_ic(x[2],e_,x[0],e,s,r,gg);
fMN.pop()
cNN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/order-detail.wxml'] = [$gwx42_XC_15, './pages/xuanfa/cloud-cinema/order-detail.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/order-detail.wxml'] = $gwx42_XC_15( './pages/xuanfa/cloud-cinema/order-detail.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/order-detail.js";define("pages/xuanfa/cloud-cinema/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=require("../constant/_image"),o=require("../constant/_index"),i=require("../_cloud-cinema"),a=require("../_utils"),r=require("../../../tpl/ad-banner"),s=(e=r)&&e.__esModule?e:{default:e},u=getApp();u.MoviePage({val_cid:"c_movie_6i2kvgzt",data:{payFailIcon:n.payFailIcon,copyIcon:n.copyIcon,invoiceIcon:n.invoiceIcon,exclamationMark:n.exclamationMark,exclamationMarkYellow:n.exclamationMarkYellow,rightArrowYellow:n.rightArrowYellow,rightArrowBlackNew:n.rightArrowBlackNew,usedCountDescIcon:n.infoIcon,invoiceDescIcon:n.infoIcon,orderDetail:{},movie:{},coupon:{},refund:{},infoList:[],useAreaSetting:{},showCouponNum:!1,isShowInvoiceIcon:!1,showServiceInfo:!1,showPayButton:!1,showShareButton:!1,showAgainButton:!1,showCinemaDialog:!1,showCityDialog:!1,showUsedCountDialog:!1,showInvoiceDialog:!1,exception:{type:0},widthStyle:""},onLoad:function(e){this.options=e,this.initBanner()},onShow:function(){this.fetchOrderDetail()},initDefaultInfo:function(){var e=u.$systemInfo.windowWidth;if(e){var t="";e>=414&&(t="large-width"),this.setData({widthStyle:t})}},initBanner:function(){var e={cityId:(u.$location.city||{}).id||1,userId:(u.getUser()||{}).userId||"",params:{movieId:this.options.movieId}};this.adBanner=new s.default({page:this,positionIds:"1392",params:{orderId:this.options.orderId}}),this.adBanner.render(e)},fetchOrderDetail:function(){var e=this;(0,i.orderDetailV2)(this.options.orderId).then((function(t){if(t&&t.orderId){var n=t||{},i=n.orderStatus,r=n.remainPayTime,s=n.movie,c=n.coupon,d=n.detail,l=n.tip,h=n.refund,m=n.invoice,f=n.bonus||{},v=f.chiefBonusManualStatus,p=f.chiefBonusManualSuccessTxt,w=f.chiefBonusManualSuccessIcon,g="",I=!1,y=!1,D=!1,T=!1,C=!1;i===o.orderStatus.will_pay?(I=!0,C=!0,g=(0,a.formatCountdownTime)(r)):i===o.orderStatus.timeout?(y=!0,C=!0):i===o.orderStatus.success_create_fail?(D=!0,g="已退款。如有问题请联系客服 "+o.CUSTOMER_PHONE):i===o.orderStatus.create_fail_refund_fail?(D=!0,g="退款失败，请联系客服 "+o.CUSTOMER_PHONE):i===o.orderStatus.create_refunding&&(T=!0,g="红包创建失败，退款中");var S=!1;2===v&&(S=!0),e.initInfoList(d),e.initCouponInfo(c,i),e.initButton(t),t.showPayInfo=I,t.showPayFail=y,t.showRefundFail=D,t.showRefunding=T,t.showServiceInfo=C,t.remainTicketText=g,t.showTransferDesc=S,t.chiefBonusManualSuccessTxt=p,t.chiefBonusManualSuccessIcon=w,s.movieImageUrl=u.img(s.movieImage,192,252),m&&m.invoiceText&&(m.showInvoiceInfo=!0,e.stats("view","b_movie_vwqp7okg_mv")),e.setData({orderDetail:t,movie:s,tip:l,refund:h,invoice:m},(function(){e.updatePayTime(),e.viewReport()}))}else e.setData({exception:{type:2}})})).catch((function(t){e.setData({exception:{type:2}}),e.reportError(t)}))},initInfoList:function(e){var t=e||{},n=t.payAmount,o=t.receiveLimit,i=t.receiveTypeDesc,a=t.dimTypeDesc,r=t.orderTime,s=t.useAreaSetting,u=[];n&&u.push({name:"总计金额",value:n+"元"}),o&&u.push({name:"每人限领数量",value:o}),i&&u.push({name:"包场方式",value:i}),a&&u.push({name:"影片版本",value:a});var c=s||{},d=c.cinemaList,l=void 0===d?[]:d,h=c.cityList,m=void 0===h?[]:h;l&&l.length>0&&(u.push({name:"观影地点限制",value:"指定影院使用",action:"showCinemaDialog"}),s.cinemaList=l.map((function(e){return e.name=e.cinemaName,e}))),m&&m.length>0&&(u.push({name:"观影地点限制",value:"指定城市使用",action:"showCityDialog"}),s.cityList=m.map((function(e){return e.nm=e.cityName,e}))),l&&0!==l.length||m&&0!==m.length||u.push({name:"观影地点限制",value:"全国上映影城均可使用"}),r&&u.push({name:"下单时间",value:r}),this.setData({infoList:u,useAreaSetting:s})},initCouponInfo:function(e,n){var i=this;if(e){var r=o.orderStatus.success_created_coupon,s=o.orderStatus.close_no_refund,u=o.orderStatus.close_refund_success,c=o.orderStatus.close_refund_fail,d=o.orderStatus.second_refund_success,l=o.orderStatus.second_refund_fail,h=o.orderStatus.first_refunding,m=o.orderStatus.second_refunding,f=e||{},v=f.receiveType,p=f.unauditedCount,w=f.unreceivedCount,g=f.receivedCount,I=f.usedCount,y=f.unUsedCount,D=f.remainRefundTime,T=f.extendInfo,C=f.usedCountDesc,S=f.limitTimeCouponCount,_=!1,B="",x="",k=!1,P=!1;switch(n){case r:_=!0;break;case s:_=!0,B="gray-num",x="gray-num";break;case u:_=!0,v===o.orderReceiveType.timeLimit&&(B="gray-num",x="gray-num");break;case c:_=!0,k=!0,v===o.orderReceiveType.timeLimit&&(B="gray-num",x="gray-num");break;case d:_=!0,B="gray-num",x="gray-num";break;case l:_=!0,k=!0,B="gray-num",x="gray-num";break;case h:_=!0;break;case m:_=!0}var M=[];(M=n===r&&v===o.orderReceiveType.confirm?[{name:"待审核",num:p||0,couponStatusStyle:B}]:[{name:"未领取",num:w||0,couponStatusStyle:B}]).push({name:"已领取",num:g||0,couponStatusStyle:x}),M.push({name:"已购票",num:I||0,couponStatusStyle:x}),v!==o.orderReceiveType.timeLimit&&M.push({name:"未购票",num:y||0,couponStatusStyle:x}),v===o.orderReceiveType.timeLimit&&C&&(P=!0);var b=T;D>-1&&(b="剩余"+(0,a.formatCountdownTime)(D)+" "+T),b&&this.stats("view","b_movie_6e72lz16_mv");var O="";S&&(O="含"+S+"张助力红包购票"),this.setData({coupon:t({},e,{infoList:M,showPhoneIcon:k,extendInfoDesc:b,showUsedCountDesc:P,limitTimeCouponCountDesc:O}),showCouponNum:_},(function(){i.updateRefundTime()}))}},initButton:function(e){var t=this,n=e||{},i=n.orderStatus,a=n.coupon,r=n.bonus,s=(a||{}).unreceivedCount,u=(r||{}).chiefBonusManualStatus,c=o.orderStatus.will_pay,d=o.orderStatus.success_created_coupon,l=!1,h=!1,m=!1,f=!1;i===c?l=!0:i===d&&s>0?h=!0:m=!0,1===u?(f=!0,h=!0):2===u&&(h=!1),this.setData({showPayButton:l,showShareButton:h,showAgainButton:m,showTransferButton:f,showBtn:l||h||m},(function(){t.viewReport()}))},updatePayTime:function(){var e=this;this.timer&&(clearInterval(this.timer),this.timer=null);var t=0;this.timer=setInterval((function(n){var o=e.data.orderDetail;t=0,0===o.orderStatus&&(t++,o.remainPayTime>0?(o.remainPayTime-=1,o.remainTicketText=(0,a.formatCountdownTime)(o.remainPayTime)):(o.orderStatus=3,o.orderStatusDesc="已关闭",o.showPayInfo=!1,o.showPayFail=!0,o.showServiceInfo=!0,e.initButton(o))),t?e.setData({orderDetail:o}):clearInterval(e.timer)}),1e3)},updateRefundTime:function(){var e=this;this.refundTimer&&(clearInterval(this.refundTimer),this.refundTimer=null),this.refundTimer=setInterval((function(n){var o=e.data.coupon,i=o.remainRefundTime,r=o.extendInfo,s="";i>0?(i-=1,s="剩余"+(0,a.formatCountdownTime)(i)+" "+r,e.setData({coupon:t({},o,{remainRefundTime:i,extendInfoDesc:s})})):-1===i?(clearInterval(e.refundTimer),e.refundTimer=null):(clearInterval(e.refundTimer),e.refundTimer=null,e.fetchOrderDetail())}),1e3)},callPhone:function(){wx.makePhoneCall({phoneNumber:o.CUSTOMER_PHONE})},copyText:function(e){var t=e.currentTarget.dataset.text;wx.setClipboardData({data:t,success:function(){wx.showToast({title:"复制成功",icon:"none"})}})},clickUsedCountIcon:function(){var e=this.data.showUsedCountDialog;this.pageClick(),this.setData({showUsedCountDialog:!e})},clickInvoiceIcon:function(){var e=this.data.showInvoiceDialog;this.setData({showInvoiceDialog:!e})},showRefundDetail:function(){var e=this.data.orderDetail.coupon;this.pageClick(),e.haveRefundFlow&&(this.stats("b_movie_6e72lz16_mc"),this.selectComponent("#refundDetailModal").showModal())},showTransferModal:function(){var e=this.data,t=e.orderDetail,n=e.bonus;this.selectComponent("#transferCouponModal").showModal(t.orderId,n)},onManualConversion:function(){this.fetchOrderDetail()},gotoInvoice:function(){var e=this.data.orderDetail.invoice;e.jumpUrl&&(this.stats("b_movie_oo0movoz_mc"),u.goto(e.jumpUrl))},gotoJumpUrl:function(){var e=this.data,t=e.coupon,n=e.orderDetail;this.stats("b_movie_kt1w42w9_mc",{order_id:n.orderId}),u.goto(t.jumpUrl)},gotoAgain:function(){var e=this.data,t=e.orderDetail,n=e.movie;this.getOpenerEventChannel().emit("orderOneMore",{movieId:n.movieId,orderId:t.orderId});var o=getCurrentPages();if(o){var i=0;o.forEach((function(e,t){"pages/xuanfa/cloud-cinema/index"===e.route&&(i=t)}));var a=o.length-(i+1);wx.navigateBack({delta:a})}},payOrder:function(){var e=this,t=this.options.orderId;wx.showLoading({title:"支付中",mask:!0}),(0,i.submitPay)(t).then((function(e){wx.hideLoading()})).catch((function(t){wx.hideLoading(),e.toast("支付失败"),"requestPayment:fail cancel"!==t.errMsg&&e.reportError(t)})).finally((function(){e.fetchOrderDetail()}))},showCinemaDialog:function(){this.setData({showCinemaDialog:!this.data.showCinemaDialog})},showCityDialog:function(){this.setData({showCityDialog:!this.data.showCityDialog})},onTapAdBanner:function(e){this.adBanner.onTapAdBanner(e)},onBannerChagne:function(e){this.adBanner.onBannerChagne(e.detail.current)},onPullDownRefresh:function(){this.fetchOrderDetail()},toShareOrder:function(){var e="/pages/xuanfa/cloud-cinema/order-share?orderId="+this.options.orderId;u.goto(e)},pageClick:function(){this.setData({showUsedCountDialog:!1,showInvoiceDialog:!1})},onUnload:function(){this.timer&&clearInterval(this.timer),this.refundTimer&&clearInterval(this.refundTimer);var e=this.data.showTransferButton;if(!e){var t=this.getOpenerEventChannel();t&&t.emit("updateBonusInfo",{showTransferButton:e})}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/order-detail.js'});require("pages/xuanfa/cloud-cinema/order-detail.js");$gwx42_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_16 || [];
function gz$gwx42_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[7],[3,'invoiceUrl']])
Z([[2,'&&'],[[7],[3,'orderList']],[[6],[[7],[3,'orderList']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'orderList']])
Z(z[3])
Z([[9],[[10],[[7],[3,'item']]],[[8],'phoneIcon',[[7],[3,'phoneIcon']]]])
Z([3,'order-item'])
Z([[7],[3,'showNoDataView']])
Z([3,'onManualConversion'])
Z([3,'transferCouponModal'])
Z(z[8])
Z([3,'gotoOrderDetail'])
Z(z[8])
Z([[7],[3,'orderId']])
Z([[2,'||'],[[7],[3,'payAmount']],[1,0]])
Z([3,'order-list'])
Z([[2,'&&'],[[7],[3,'showCouponNum']],[[7],[3,'couponInfo']]])
Z([[2,'&&'],[[7],[3,'showTransferDesc']],[[7],[3,'chiefBonusManualSuccessTxt']]])
Z([[7],[3,'chiefBonusManualSuccessIcon']])
Z([[7],[3,'extendInfo']])
Z([[7],[3,'showPhoneIcon']])
Z([[7],[3,'showPayButton']])
Z([[2,'||'],[[2,'||'],[[7],[3,'showShareCoupon']],[[7],[3,'showConfirmCoupon']]],[[7],[3,'showTransferBtn']]])
Z([3,'bottom-button-wrapper'])
Z([[7],[3,'showTransferBtn']])
Z([[7],[3,'showShareCoupon']])
Z([[7],[3,'showConfirmCoupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_16=true;
var x=['./pages/xuanfa/cloud-cinema/order-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["order-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_16_1()
var b=x[0]+':order-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/cloud-cinema/order-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',13,'class',1,'data-id',2],[],e,s,gg)
var hG=_mz(z,'custom-price',['price',16,'themeStyle',1],[],e,s,gg)
_(oB,hG)
var xC=_v()
_(oB,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
var oH=_v()
_(oD,oH)
if(_oz(z,20,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
else if(_oz(z,21,e,s,gg)){oD.wxVkey=2
var cI=_v()
_(oD,cI)
if(_oz(z,22,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,23,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,24,e,s,gg)){cF.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',25,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,26,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,27,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,28,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cF,oJ)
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
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_16_1()
var c8O=e_[x[0]].j
var h9O=_n('view')
_rz(z,h9O,'class',0,e,s,gg)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,1,e,s,gg)){o0O.wxVkey=1
}
var cAP=_v()
_(h9O,cAP)
if(_oz(z,2,e,s,gg)){cAP.wxVkey=1
var oBP=_v()
_(cAP,oBP)
var lCP=function(tEP,aDP,eFP,gg){
var oHP=_v()
_(eFP,oHP)
var xIP=_oz(z,8,tEP,aDP,gg)
var oJP=_gd(x[0],xIP,e_,d_)
if(oJP){
var fKP=_1z(z,7,tEP,aDP,gg) || {}
var cur_globalf=gg.f
oHP.wxXCkey=3
oJP(fKP,fKP,oHP,gg)
gg.f=cur_globalf
}
else _w(xIP,x[0],1,558)
return eFP
}
oBP.wxXCkey=2
_2z(z,5,lCP,e,s,gg,oBP,'item','index','index')
}
else if(_oz(z,9,e,s,gg)){cAP.wxVkey=2
}
var cLP=_mz(z,'transfer-coupon-modal',['bind:onManualConversion',10,'id',1],[],e,s,gg)
_(h9O,cLP)
o0O.wxXCkey=1
cAP.wxXCkey=1
_(r,h9O)
_ic(x[1],e_,x[0],e,s,r,gg);
c8O.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/order-list.wxml'] = [$gwx42_XC_16, './pages/xuanfa/cloud-cinema/order-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/order-list.wxml'] = $gwx42_XC_16( './pages/xuanfa/cloud-cinema/order-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/order-list.js";define("pages/xuanfa/cloud-cinema/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../constant/_image"),t=require("../constant/_index"),r=require("../_cloud-cinema"),a=require("../_utils"),o=getApp();o.MoviePage({val_cid:"c_movie_05gt6xfb",data:{arrowIcon:e.rightArrowYellow,phoneIcon:e.phoneIcon,orderList:[],offset:0,hasMore:!0,showNoDataView:!1,noDataIcon:e.noThingIcon,invoiceUrl:"",timestamp:0},onLoad:function(e){this.options=e,this.getInvoiceUrl()},getInvoiceUrl:function(){var e=this;(0,r.invoiceEntrance)().then((function(t){t.url&&e.stats("view","b_movie_lh0i3m70_mv"),e.setData({invoiceUrl:t.url})})).catch((function(t){e.reportError(t)}))},getOrderList:function(e,n,s){var i=this;wx.showLoading({title:"正在加载",mask:!0}),(0,r.orderListV2)(e,n,s).then((function(r){var s=r.data,u=r.paging,c=u.hasMore,d=u.timestamp,h=u.offset;if(s&&0!==s.length){var l=s.map((function(e){var r=t.orderStatus.will_pay,n=t.orderStatus.success_will_create_coupon,s=t.orderStatus.success_created_coupon,i=t.orderStatus.close_no_refund,u=t.orderStatus.close_refund_success,c=t.orderStatus.close_refund_fail,d=t.orderStatus.success_create_fail,h=t.orderStatus.create_fail_refund_fail,l=t.orderStatus.second_refund_success,m=t.orderStatus.second_refund_fail,f=t.orderStatus.first_refunding,v=t.orderStatus.second_refunding,p=e||{},_=p.orderStatus,w=p.receiveType,g=p.unauditedCount,S=p.unreceivedCount,T=p.receivedCount,y=p.usedCount,b=p.unUsedCount,I=p.remainPayTime,L=p.bonus||{},C=L.chiefBonusManualStatus,M=L.chiefBonusManualSuccessTxt,P=L.chiefBonusManualSuccessIcon,k="",x="",D="",B=!1,O=!1,U=!1,q=!1,E=!1;switch(_){case r:k="red-status",I>0&&(O=!0,D=(0,a.formatCountdownTime)(I));break;case n:k="red-status";break;case s:x="num-black",B=!0,S>0&&(E=!0,w===t.orderReceiveType.confirm&&(U=!0));break;case i:case u:B=!0;break;case c:k="yellow-status",B=!0,q=!0;break;case d:k="yellow-status";break;case h:k="yellow-status",q=!0;break;case l:B=!0;break;case m:q=!0,B=!0;break;case f:B=!0;break;case v:B=!0}var R=!1,N=!1;1===C?(R=!0,E=!0):2===C&&(N=!0,E=!1);var V=[];return(V=_===s&&w===t.orderReceiveType.confirm?[{name:"待审核",num:g||0,couponStatusStyle:x}]:[{name:"未领取",num:S||0,couponStatusStyle:x}]).push({name:"已领取",num:T||0,couponStatusStyle:x}),V.push({name:"已购票",num:y||0,couponStatusStyle:x}),w!==t.orderReceiveType.timeLimit&&V.push({name:"未购票",num:b||0,couponStatusStyle:x}),e.remainTicketText=D,e.showCouponNum=B,e.showPayButton=O,e.showShareCoupon=E,e.showTransferBtn=R,e.showTransferDesc=N,e.couponInfo=V,e.movieImageUrl=o.img(e.movieImage,192,252),e.orderStatusStyle=k,e.showConfirmCoupon=U,e.showPhoneIcon=q,e.chiefBonusManualSuccessTxt=M,e.chiefBonusManualSuccessIcon=P,e})),m=i.data.orderList;0!==e&&(l=m.concat(l)),i.setData({orderList:l,hasMore:c||!1,timestamp:d||0,offset:n>50?n-50:h},(function(){i.updatePayTime(),i.viewReport()}))}else i.setData({showNoDataView:0===h})})).catch((function(t){i.setData({showNoDataView:0===e}),i.reportError(t)})).finally((function(){wx.hideLoading()}))},updatePayTime:function(){var e=this;this.timer&&(clearInterval(this.timer),this.timer=null);var t=0;this.timer=setInterval((function(r){var o=e.data.orderList;t=0,o=o.map((function(e){return 0===e.orderStatus&&(e.remainPayTime>0?(e.remainPayTime-=1,e.remainTicketText=(0,a.formatCountdownTime)(e.remainPayTime),t++):e.showPayButton&&(e.orderStatus=3,e.orderStatusDesc="已关闭",e.orderStatusStyle="",e.showPayButton=!1)),e})),e.setData({orderList:o}),t||clearInterval(e.timer)}),1e3)},onPullDownRefresh:function(){this.getOrderList(0,50,0)},onReachBottom:function(){var e=this.data,t=e.offset,r=e.hasMore,a=e.timestamp;r&&this.getOrderList(t+50,50,a)},payOrder:function(e){var t=this,a=e.currentTarget.dataset.id;this.stats("b_movie_whdsfzna_mc"),wx.showLoading({title:"支付中",mask:!0}),(0,r.submitPay)(a).then((function(e){wx.hideLoading()})).catch((function(e){wx.hideLoading(),t.toast("支付失败"),"requestPayment:fail cancel"!==e.errMsg&&t.reportError(e)}))},showTransferModal:function(e){var t=e.currentTarget.dataset,r=t.orderid,a=t.bonus;this.stats("b_moviepro_xq5wb7p3_mc",{order_id:r}),this.selectComponent("#transferCouponModal").showModal(r,a)},onManualConversion:function(e){var t=e.detail.orderId,r=this.data.orderList.map((function(e){return e.orderId===t&&(e.showTransferBtn=!1,e.showTransferDesc=!0,e.showShareCoupon=!1),e}));this.setData({orderList:r})},gotoApplyJumpUrl:function(e){var t=e.currentTarget.dataset.url;o.goto(t)},gotoOrderDetail:function(e){var t=e.currentTarget.dataset.id;this.stats("b_movie_qiazf4po_mc",{order_id:t});var r=this.getOpenerEventChannel();wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/order-detail?orderId="+t,events:{orderOneMore:function(e){r.emit("orderOneMore",e)}}})},gotoInvoice:function(){var e=this.data.invoiceUrl;this.stats("b_movie_lh0i3m70_mc"),o.goto(e)},callPhone:function(){wx.makePhoneCall({phoneNumber:t.CUSTOMER_PHONE})},onShow:function(){var e=this.data,t=e.orderList,r=e.timestamp,a=t.length||50;this.getOrderList(0,a,r)},onHide:function(){this.timer&&clearInterval(this.timer)},onUnload:function(){this.timer&&clearInterval(this.timer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/order-list.js'});require("pages/xuanfa/cloud-cinema/order-list.js");$gwx42_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_17 || [];
function gz$gwx42_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[7],[3,'showTransferBtn']])
Z([3,'onManualConversion'])
Z([3,'transferCouponModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_17=true;
var x=['./pages/xuanfa/cloud-cinema/order-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_17_1()
var oNP=e_[x[0]].j
var cOP=_n('view')
_rz(z,cOP,'class',0,e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,1,e,s,gg)){oPP.wxVkey=1
}
var lQP=_mz(z,'transfer-coupon-modal',['bind:onManualConversion',2,'id',1],[],e,s,gg)
_(cOP,lQP)
oPP.wxXCkey=1
_(r,cOP)
_ic(x[1],e_,x[0],e,s,r,gg);
oNP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/order-share.wxml'] = [$gwx42_XC_17, './pages/xuanfa/cloud-cinema/order-share.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/order-share.wxml'] = $gwx42_XC_17( './pages/xuanfa/cloud-cinema/order-share.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/order-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/order-share.js";define("pages/xuanfa/cloud-cinema/order-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],r=!0,n=!1,a=void 0;try{for(var o,s=e[Symbol.iterator]();!(r=(o=s.next()).done)&&(i.push(o.value),!t||i.length!==t);r=!0);}catch(e){n=!0,a=e}finally{try{!r&&s.return&&s.return()}finally{if(n)throw a}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../constant/_image"),n=require("../_cloud-cinema"),a=require("../../../scripts/wxacode-unlimit"),o=require("../../../scripts/utils"),s=require("../constant/_index"),h=getApp(),g=750,d=1345,l=0;h.MoviePage({val_cid:"c_movie_ek25bssi",data:{shareInfo:{},shareImageUrl:"",arrowIcon:r.rightArrowYellow,showTransferBtn:!1},onLoad:function(e){this.options=e,this.count=0,e.from&&wx.setNavigationBarTitle({title:"购买成功"}),wx.showLoading({title:"正在生成分享图",mask:!0}),this.fetchData()},fetchData:function(e){var t=this;this.fetchDataTimer&&clearTimeout(this.fetchDataTimer),l=0;var r=h.$systemInfo.screenWidth;2*r>750&&(g=2*r),(0,n.shareInfo)(this.options.orderId).then((function(e){var r=e||{},n=r.needReload,o=r.bonus;if(n)return t.count<=5?(t.count++,void(t.fetchDataTimer=setTimeout((function(){t.fetchData()}),2e3))):(wx.showToast({title:"数据获取失败，请稍后重试",icon:"none"}),void t.reportError({message:"云包场 - 分享图生成失败 - shareInfo 数据为空"}));var s=!1;o&&1===o.chiefBonusManualStatus&&(s=!0),t.setData({shareInfo:e,showTransferBtn:s},(function(){t.viewReport()}));var g=h.img(e.posterUrl||e.imageUrl);Promise.all([h.wx2promiseify(wx.getImageInfo,{src:g}),(0,a.getRockQRCode)({pageUrl:e.shareUrl||"",pathDesc:"分享红包",isRedirect:!1,cloudBiz:1})]).then((function(r){var n=i(r,2),a=n[0],o=n[1];return t.drawImage(e,o,a)})).then((function(e){!function(e){t.setData({shareImageUrl:e})}(e)})).catch((function(e){wx.hideLoading(),t.reportError({message:"云包场 - 分享图生成失败",err:e}),wx.showToast({title:"图片生成失败",icon:"none"})}))})).catch((function(e){wx.hideLoading(),t.reportError({message:"云包场 - 分享图生成失败",err:e}),wx.showToast({title:"图片生成失败",icon:"none"})}))},drawImage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=this,r=arguments[1],a=arguments[2];this.canvasContext=wx.createCanvasContext("shareImageCanvas");var o=this.getImageHeight(t,a),s=o.imageHeight,c=o.imageWidth,u=this.createInvitationInfo(t),m=u.avatarImgArr,x=void 0===m?[]:m,p=u.invitationTextArr,f=void 0===p?[]:p,v=this.createInvitationMsg(t),y=v.invitationMsgImgArr,w=v.invitationMsgTextArr,T=this.createThemeMovieBg(t,s),I=T.themeMovieBgImgArr,A=this.createTimeArr(t),b=A.timeTextArr,z=this.createMovieImageArr(t,s,c),F=z.movieImageArr,C=z.movieRectArr,B=this.createQRCodeArr(t,r),R=B.qrCodeImgArr,M=B.qrCodeRectArr,S=B.qrCodeTextArr,D=this.createBgInfo(t),k=D.bgRectArr,_=D.bgImgArr,H={width:g,height:d=l,rectArr:[].concat(e(k),e(C),e(M)),imgArr:[].concat(e(_),e(x),e(y),e(I),e(F),e(R)),avatarArr:[],circleArr:[],textArr:[].concat(e(f),e(w),e(b),e(S)),lineArr:[],shapeArr:[]},U={activityId:"F301717C77488E3AD2C17764841303D4",activityKey:"N8aeQYfsP9Xp0zFp6OVPHhj04CtgZlNy",drawData:H};return h.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(U).end().then((function(e){return e.body})).then((function(e){if(e.success){var t=h.img(e.data,g,d);return(0,n.cacheSharePicture)(t,i.options.orderId),t}return""}))},getImageHeight:function(e,t){var i=(e||{}).skinTheme,r=t||{},n=r.height,a=r.width,o=920,h=g-100;return i==s.themeType.spring_festival&&(h=g-170),n&&a&&(o=Math.floor(h*(n/a))),{imageHeight:o,imageWidth:h}},createInvitationInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.showAvatar?this.createInfoWithAvatar(e):this.createInfoWithoutAvatar(e)},createInfoWithAvatar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=[],n=[],a=140,d=e.avatar,c=e.celebrityUrl,u=e.nickName,m=e.movieName,x=void 0===m?"":m,p=e.helpText,f=e.dimTypeDesc,v=e.skinTheme,y=e.receiveType,w=e.invitationMsg,T=h.img(d||r.defaultAvatarUrl,{w:110,h:110,l:0});c=h.img(c,{w:110,h:110,l:0});var I=f?f+"版":"",A=u,b=56,z=64,F="邀您观影"+I+"《"+x+"》",C=36,B=44,R="YOUSHEhaoshenti",M=12,S="";v==s.themeType.spring_festival&&(a=90,b=52,C=30,B=38,R="AlimamaDongFangDaKai",M=12),y==s.orderReceiveType.special&&(F="邀您观影"+I+"《"+x+"》"+(S="特殊场"),C=28);var D=I.length,k=S.length;if(c){var _=u+"邀您观影"+I+"《"+x+"》",H=(0,o.getStringByteLength)(_)/2;A=u+"邀您观影"+I+"《"+(x=H>15?x.substring(0,x.length-(H-15))+"...":x)+"》",b=28,z=42,F=p,C=28,B=42}else if(x&&x.length>9-D-k){C=y==s.orderReceiveType.special?26:30;var U=M-D-k;F="邀您观影"+I+"《"+x.substring(0,U)+(x.length>U?"...》":"》")+S}this.canvasContext.font=b+"px PingFangSC-Regular";var E=this.canvasContext.measureText(A).width;this.canvasContext.font=C+"px PingFangSC-Regular";var L=this.canvasContext.measureText(F).width,P=L,W=A.length;E>L&&(P=E,W=F.length);var q=c?(g-(P+190+12-4*W.length))/2:(g-(P+110+12-4*W))/2;i.push({drawType:"image",url:r.avatarBorderImage,x:q,y:a,width:110,height:110,borderRadius:55,zIndex:5}),i.push({drawType:"image",url:T,x:q,y:a,width:110,height:110,borderRadius:55,zIndex:4});var O=0;w&&(O=26,i.push({drawType:"image",url:r.editInvitationArrow,x:q+25,y:a+110+10,width:60,height:16,zIndex:4})),c&&(i.push({drawType:"image",url:r.avatarBorderImage,x:q+80,y:a,width:110,height:110,borderRadius:55,zIndex:7}),i.push({drawType:"image",url:c,x:q+80,y:a,width:110,height:110,borderRadius:55,zIndex:6}));var N=c?q+190+16:q+110+16,Y=c?a+16:a,j={color:"#FFE9BA"};return v==s.themeType.spring_festival&&(j={gradient:{type:"linear",options:{colorArr:[{position:0,color:"#FFEEC1"},{position:1,color:"#FFE091"}],startX:N,startY:Y,endX:N+E,endY:Y}}}),n.push(t({drawType:"text",text:A,x:N,y:Y+6,fontSize:b,lineHeight:z,fontFamily:R,textAlign:"left",textBaseline:"top",zIndex:4},j)),n.push({drawType:"text",text:F,x:N,y:Y+6+z+2,fontSize:C,lineHeight:B,fontFamily:R,textAlign:"left",textBaseline:"top",color:"#FFE9BA",zIndex:4}),l+=a+110+O,{avatarImgArr:i,invitationTextArr:n}},createInfoWithoutAvatar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=[],i=140,r=e.celebrityUrl,n=e.nickName,a=e.movieName,h=e.helpText,d=e.dimTypeDesc,c=e.skinTheme,u=e.receiveType,m=e.invitationMsg,x=d?d+"版":"",p=x.length,f=n,v=56,y=64,w="邀您观影"+x+"《"+a+"》",T=36,I=44,A="YOUSHEhaoshenti",b="",z=0;if(u==s.orderReceiveType.special&&(z=(b="特殊场").length,w="邀您观影"+x+"《"+a+"》"+b),c==s.themeType.spring_festival&&(i=90,v=52,T=30,I=38,A="AlimamaDongFangDaKai"),r){var F=n+"邀您观影"+x+"《"+a+"》",C=(0,o.getStringByteLength)(F)/2;f=n+"邀您观影"+x+"《"+(a=C>19?a.substring(0,a.length-(C-19))+"...":a)+"》",v=32,y=42,w=h,T=32,I=42}else if(a.length>13-p-z){var B=16-p-z;w="邀您观影"+x+"《"+a.substring(0,B)+(a.length>B?"...》":"》")+b,T=u==s.orderReceiveType.special?28:30}var R=0;return m&&(R=c==s.themeType.spring_festival?16:26),t.push({drawType:"text",text:f,x:g/2,y:i,fontSize:v,lineHeight:y,fontFamily:A,textAlign:"center",textBaseline:"top",color:"#FFE9BA"}),t.push({drawType:"text",text:w,x:g/2,y:i+y+2,fontSize:T,lineHeight:I,fontFamily:A,textAlign:"center",textBaseline:"top",color:"#FFE9BA",zIndex:4}),l+=i+110+R,{invitationTextArr:t}},createInvitationMsg:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.skinTheme,n=t.invitationMsg,a=[],o=[],h="YOUSHEhaoshenti",d=0;if(n){var c="“"+n+"”",u=100,m=28,x=50,p=r.invitationMsgBgImage;d=28,i==s.themeType.spring_festival&&(x=55,m=24,h="AlimamaDongFangDaKai",p=r.sfInvitationMsgBgImage,d=24);var f=this.getMultiLineText({text:c,x:x+20,y:l+d,fontSize:m,width:g-2*x-40,height:u,lineHeight:36,fontFamily:h,textAlign:"center",textBaseline:"top",color:"rgba(255, 225, 161, 0.9)",zIndex:5})||[];f.length>1?(u=i==s.themeType.spring_festival?102:120,p=i==s.themeType.spring_festival?"https://p0.pipi.cn/rock/prod/common/image/2a4ad41f3bcef3d2f8091f0773eba099.png?imageMogr2/thumbnail/2500x2500%3E":"https://p0.pipi.cn/rock/prod/common/image/72253b715d894858774e0d77ff00a0e2.png?imageMogr2/thumbnail/2500x2500%3E",a.push({drawType:"image",x:x,y:l,zIndex:4,height:u,width:g-110,url:p}),o.push.apply(o,e(f))):(u=i==s.themeType.spring_festival?72:100,a.push({drawType:"image",x:x,y:l,zIndex:4,height:u,width:g-2*x,url:p}),o.push({drawType:"text",text:c,x:g/2,y:l+24,fontSize:m,lineHeight:36,fontFamily:h,textAlign:"center",textBaseline:"top",color:"rgba(255, 225, 161, 0.9)",zIndex:5})),d=u}return l+=d,{invitationMsgImgArr:a,invitationMsgTextArr:o}},createThemeMovieBg:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],i=e||{},n=i.skinTheme,a=i.invitationMsg,o=[];if(n==s.themeType.spring_festival){var h=t+90+30-140-140,d=(l=a?l+50:l+60)+(90+t+30)/2-282,c=l+90+t-34;o.push({drawType:"image",x:55,y:l,zIndex:3,height:140,width:g-110,url:r.sfBasicUpBgImage},{drawType:"image",x:55,y:l+140,zIndex:3,height:h,width:g-110,url:r.sfBasicCenterBgImage},{drawType:"image",x:55,y:l+140+h,zIndex:3,height:140,width:g-110,url:r.sfBasicDownBgImage},{drawType:"image",x:(g-370)/2,y:l-30,zIndex:4,height:64,width:370,url:r.sfCoupletsHorizontal},{drawType:"image",x:19,y:d,zIndex:4,height:564,width:72,url:r.sfCoupletsLeft},{drawType:"image",x:g-55-36,y:d,zIndex:4,height:564,width:72,url:r.sfCoupletsRight},{drawType:"image",x:85,y:l+90,zIndex:4,height:34,width:34,url:r.sfCornerLeftTop},{drawType:"image",x:g-85-34,y:l+90,zIndex:4,height:34,width:34,url:r.sfCornerRightTop},{drawType:"image",x:g-85-34,y:c,zIndex:4,height:34,width:34,url:r.sfCornerRightBottom},{drawType:"image",x:85,y:c,zIndex:4,height:34,width:34,url:r.sfCornerLeftBottom})}return{themeMovieBgImgArr:o}},createTimeArr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},i=t.skinTheme,r=t.orderStartTime,n=t.address,a=t.showCount,o=t.count,h=t.invitationMsg,d=[],c=24,u=24,m="YOUSHEhaoshenti",x=60,p=g-50-10,f=4,v="#FFE1A1";if(i==s.themeType.spring_festival?(c=22,u=22,m="URW DIN",x=108,p=g-85-23,f=54,v="#FFA348"):h||(f=34),d.push({drawType:"text",text:r,x:x,y:l+f,zIndex:5,fontSize:c,lineHeight:u,fontWeight:"400",fontFamily:m,textAlign:"left",color:v,textBaseline:"top"},{drawType:"text",text:n,x:p,y:l+f,zIndex:5,fontSize:c,lineHeight:u,fontWeight:"400",fontFamily:m,textAlign:"right",color:v,textBaseline:"top"}),a){var y="座位数:"+o;this.canvasContext.font=c+"px PingFangSC-Regular";var w=this.canvasContext.measureText(e.orderStartTime).width,T=this.canvasContext.measureText(e.address).width,I=this.canvasContext.measureText(y).width,A=(g-2*x-w-T-I)/2+w+x;d.push({drawType:"text",text:y,x:A,y:l+f,zIndex:5,fontSize:c,lineHeight:u,fontWeight:"400",fontFamily:m,textAlign:"left",color:v,textBaseline:"top"})}return l+=f+u+4+10,{timeTextArr:d}},createMovieImageArr:function(e,t,i){var r=e||{},n=r.skinTheme,a=r.posterUrl,o=r.imageUrl,g=r.invitationMsg,d=a||o,c=50,u=0,m=!1,x=i;if(n==s.themeType.movie){var p=t/i,f=i*(g?1.5:1.6);t>f&&(c+=(x-(i=(t=f)/p))/2,m=!0)}n==s.themeType.spring_festival&&(c=85,u=30);var v=[],y=[],w=20;if(m){var T=Math.round((x-i)/2);w=T>0&&T<=10?20-T:T>10&&T<=20?Math.round(T/2):0,v.push({drawType:"image",x:50,y:l,zIndex:4,height:t,width:x,url:h.img(d,{w:x,h:t,c:0}),blur:8,borderRadius:20}),y.push({drawType:"rect",x:50,y:l,zIndex:5,height:t,width:x,borderRadius:20,backgroundColor:"rgba(0,0,0,0.05)"})}return v.push({drawType:"image",x:c,y:l,zIndex:6,height:t,width:i,url:h.img(d,{w:i,h:t,c:0}),borderRadius:w}),l+=t+u+20,{movieImageArr:v,movieRectArr:y}},createQRCodeArr:function(e,t){var i=e||{},r=i.skinTheme,n=i.orderEndTime,a=i.centerMessage1,d=i.showCompanyLogo,c=i.companyLogoUrl,u=[],m=[],x=[],p=50,f=55,v=28,y=g-100,w="#00000026",T="YOUSHEhaoshenti";r===s.themeType.spring_festival&&(p=55,y=g-110,w="#A30004",T="URW DIN"),m.push({drawType:"rect",x:p,y:l,zIndex:3,height:180,width:y,borderRadius:20,backgroundColor:w},{drawType:"rect",x:p+30,y:l+30,zIndex:4,height:120,width:120,borderRadius:12,color:"#FFFFFF"}),u.push({drawType:"image",x:p+30,y:l+30,zIndex:5,height:120,width:120,url:h.img(t,120,120),borderRadius:12});var I="领取截止至"+(0,o.formatDate)(new Date(n),"yyyy年MM月dd日hh:mm:ss"),A="",b=a;return d&&c&&(f=42,v=26,b="免费领取红包截止至",I=(0,o.formatDate)(new Date(n),"yyyy年MM月dd日"),A=(0,o.formatDate)(new Date(n),"hh:mm:ss"),u.push({drawType:"image",x:p+y-30-120,y:l+30,zIndex:5,height:120,width:120,url:c,borderRadius:12})),x.push({drawType:"text",text:b,x:p+170,y:l+f,zIndex:4,fontSize:v,lineHeight:v,fontWeight:"600",fontFamily:T,textAlign:"left",color:"#FFFFFF",textBaseline:"top"},{drawType:"text",text:I,x:p+170,y:l+f+v+18,zIndex:4,fontSize:v,lineHeight:v,textAlign:"left",fontFamily:T,color:"rgba(255, 255, 255, 0.8)",textBaseline:"top"}),A&&x.push({drawType:"text",text:A,x:p+170,y:l+f+2*v+18+8,zIndex:4,fontSize:v,lineHeight:v,textAlign:"left",fontFamily:T,color:"rgba(255, 255, 255, 0.8)",textBaseline:"top"}),l+=230,{qrCodeImgArr:u,qrCodeRectArr:m,qrCodeTextArr:x}},createBgInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.skinTheme,i=e.backgroundColor,n=[],a=[];return t==s.themeType.spring_festival?(n.push({drawType:"rect",x:0,y:0,zIndex:1,height:l,width:g,lineWidth:1,borderRadius:0,backgroundColor:"#C1000F",borderColor:"#C1000F"}),a.push({drawType:"image",x:0,y:0,zIndex:2,height:l,width:g,url:r.sfBgImage})):(n.push({drawType:"rect",x:0,y:0,zIndex:1,height:l,width:g,lineWidth:1,borderRadius:0,backgroundColor:i,borderColor:i}),a.push({drawType:"image",x:0,y:0,zIndex:3,height:l,width:g,url:r.mottledBgImage},{drawType:"image",x:0,y:0,zIndex:2,height:892,width:g,url:r.catBgImage})),{bgRectArr:n,bgImgArr:a}},getMultiLineText:function(e){var t=e.text,i=e.lineHeight,r=e.zIndex,n=void 0===r?9:r,a=e.fontSize,o=e.fontFamily,s=e.color,h=e.textAlign,g=e.x,d=e.y,l=e.width,c=e.height,u=e.list,m=void 0===u?[]:u,x=e.isDra,p=void 0!==x&&x,f=(i=i||1.1*a)-a,v=d+f/2,y=0,w=!1;for("center"===h?g+=l/2:"right"===h&&(g+=l);v<d+c-a&&!w;){var T=v+f+a>d+c-a,I=this.getLineText(y,t,l,a,T,p),A=I.drawText,b=I.endIndex,z=I.isEnd;m.push({drawType:"text",text:A,x:g,y:v,zIndex:n,fontSize:a,lineHeight:i,textAlign:h,color:s,fontFamily:o}),v+=f+a,w=z,y=b}return m},getLineText:function(e,t,i,r){var n=arguments.length>4&&void 0!==arguments[4]&&arguments[4];this.canvasContext.font=r+"px PingFangSC-Regular";for(var a=Math.floor(i/r)+e,o=t.substring(e,a),s=this.canvasContext.measureText(o).width>=i,h=s;h===s&&(s||!(a>t.length));)a+=s?-1:1,h=this.canvasContext.measureText(t.substring(e,a)).width>=i;var g=a,d=t.substring(e,g),l=g>d.length;return n&&!l&&(g-=1),{drawText:d,endIndex:g,isEnd:l}},downloadPromise:function(e){return new Promise((function(t,i){/^((http|wxfile):\/\/tmp)/.test(e)?t(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t(e.tempFilePath)},fail:function(e){i(e)}})}))},checkSetting:function(e){wx.getSetting({success:function(t){t&&"getSetting:ok"===t.errMsg&&(!1===t.authSetting["scope.writePhotosAlbum"]?wx.showModal({content:"检测到您未打开微信图片保存授权。开启授权，即可保存图片。",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){}})}}):e())}})},saveImage:function(){var e=this;this.stats("b_movie_p295yfcr_mc",{order_id:this.options.orderId}),this.checkSetting(function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function r(n,a){try{var o=t[n](a),s=o.value}catch(e){return void i(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){var i,r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"正在保存图片...",mask:!0}),i=e.data.shareImageUrl,t.next=4,e.downloadPromise(i);case 4:r=t.sent,wx.authorize({scope:"scope.writePhotosAlbum",success:function(){h.saveImageToPhotosAlbum({filePath:r,success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！")},fail:function(e){wx.hideLoading()}})},fail:function(e){wx.hideLoading()}});case 6:case"end":return t.stop()}}),t,e)}))))},showTransferModal:function(){var e=this.data.shareInfo||{},t=e.orderId,i=e.bonus;this.selectComponent("#transferCouponModal").showModal(t,i)},onManualConversion:function(e){this.setData({showTransferBtn:!1})},gotoDetail:function(){var e=this.options.orderId,t=this;this.stats("b_movie_3xt2xw0j_mc"),wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/order-detail?orderId="+e,events:{updateBonusInfo:function(e){(e||{}).showTransferButton||t.setData({showTransferBtn:!1})}}})},gotoEditPoster:function(){var e=this.data.shareInfo,t=e.movieId,i=e.count,r=e.type,n=e.orderId,a=e.celebrityUrl,o=e.helpText,s=e.dimTypeDesc,h=e.skinTheme,g=e.receiveType;o=o?encodeURIComponent(o):"";var d=this,l="&seatAmount="+i+"&limitType="+r+"&helpText="+o+"&celebrityUrl="+(a||"")+"&dimTypeDesc="+s+"&selectedThemeType="+h+"&receiveType="+g;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/edit-poster?movieId="+t+"&orderId="+n+l,events:{updateUserInfo:function(){setTimeout((function(){wx.showLoading({title:"正在生成分享图",mask:!0})}),500),d.fetchData(!0)}}})},finishLoading:function(){wx.hideLoading()},loadFailed:function(){this.toast("图片加载失败，请稍后尝试"),wx.hideLoading()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/order-share.js'});require("pages/xuanfa/cloud-cinema/order-share.js");$gwx42_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_18 || [];
function gz$gwx42_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_18=true;
var x=['./pages/xuanfa/cloud-cinema/pay-fail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_18_1()
var tSP=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
tSP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/pay-fail.wxml'] = [$gwx42_XC_18, './pages/xuanfa/cloud-cinema/pay-fail.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/pay-fail.wxml'] = $gwx42_XC_18( './pages/xuanfa/cloud-cinema/pay-fail.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/pay-fail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/pay-fail.js";define("pages/xuanfa/cloud-cinema/pay-fail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var a=require("../constant/_image");getApp().MoviePage({val_cid:"c_movie_xqx337lf",data:{payFailIcon:a.payFailIcon}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/pay-fail.js'});require("pages/xuanfa/cloud-cinema/pay-fail.js");$gwx42_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_19 || [];
function gz$gwx42_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scale-info'])
Z([3,'list'])
Z([[7],[3,'scaleList']])
Z([3,'index'])
Z([3,'switchTab'])
Z([a,[3,'scale-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'scaleIndex']]],[1,'active'],[1,'']]])
Z([3,'scaleIndex'])
Z([[6],[[7],[3,'item']],[3,'isDiyItem']])
Z([[7],[3,'index']])
Z(z[7])
Z([[2,'!'],[[7],[3,'hasDiy']]])
Z([[2,'&&'],[[7],[3,'remindInfo']],[[6],[[7],[3,'remindInfo']],[3,'cooperationInfo']]])
Z([[7],[3,'isShowDiyBox']])
Z([[6],[[7],[3,'dealList']],[[7],[3,'dealIndex']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_19=true;
var x=['./pages/xuanfa/cloud-cinema/scale-info.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_19_1()
var bUP=e_[x[0]].j
var oVP=_n('view')
_rz(z,oVP,'class',0,e,s,gg)
var fYP=_n('view')
_rz(z,fYP,'class',1,e,s,gg)
var h1P=_v()
_(fYP,h1P)
var o2P=function(o4P,c3P,l5P,gg){
var t7P=_mz(z,'view',['bind:tap',4,'class',1,'data-area',2,'data-diy',3,'data-id',4],[],o4P,c3P,gg)
var e8P=_v()
_(t7P,e8P)
if(_oz(z,9,o4P,c3P,gg)){e8P.wxVkey=1
}
e8P.wxXCkey=1
_(l5P,t7P)
return l5P
}
h1P.wxXCkey=2
_2z(z,2,o2P,e,s,gg,h1P,'item','index','index')
var cZP=_v()
_(fYP,cZP)
if(_oz(z,10,e,s,gg)){cZP.wxVkey=1
}
cZP.wxXCkey=1
_(oVP,fYP)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,11,e,s,gg)){xWP.wxVkey=1
}
var oXP=_v()
_(oVP,oXP)
if(_oz(z,12,e,s,gg)){oXP.wxVkey=1
var b9P=_v()
_(oXP,b9P)
if(_oz(z,13,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
}
xWP.wxXCkey=1
oXP.wxXCkey=1
_(r,oVP)
_ic(x[1],e_,x[0],e,s,r,gg);
bUP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/scale-info.wxml'] = [$gwx42_XC_19, './pages/xuanfa/cloud-cinema/scale-info.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/scale-info.wxml'] = $gwx42_XC_19( './pages/xuanfa/cloud-cinema/scale-info.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/scale-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/scale-info.js";define("pages/xuanfa/cloud-cinema/scale-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],a=!0,n=!1,r=void 0;try{for(var o,s=t[Symbol.iterator]();!(a=(o=s.next()).done)&&(i.push(o.value),!e||i.length!==e);a=!0);}catch(t){n=!0,r=t}finally{try{!a&&s.return&&s.return()}finally{if(n)throw r}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=require("../_cloud-cinema"),i=require("../constant/_image"),a=getApp();a.MoviePage({val_cid:"c_movie_anz6hnff",data:{dealList:[],scaleList:[],isShowDiyBox:!1,inputValue:"",diyValue:"",isInputValid:!0,closeIcon:i.closeIcon,hasDiy:!1,remindInfo:{},rightArrowDark:i.rightArrowDark,rightArrowRed:i.rightArrowRed,copyIcon:i.copyIcon,minLimit:15},onLoad:function(t){this.options=t,this.fetchData()},fetchData:function(){var i=this,a=this.options,n=a.price,r=a.quantity;Promise.all([(0,e.getScaleList)(),(0,e.getDealList)()]).then((function(e){var a=t(e,2),o=a[0],s=void 0===o?{}:o,l=a[1],u=void 0===l?[]:l,c=s.list,d=s.scaleRule,h=void 0===d?[]:d,f=s.minLimit,m=s.cooperationInfo,y=s.copyInfo;u.length%3==2&&u.push({isPlaceholder:!0});var p=u.findIndex((function(t){return t.price===Number(n)})),v=c.findIndex((function(t){return t.amount===Number(r)})),I=v<0;I&&c.push({amount:Number(r),isDiyItem:!0}),i.setData({scaleList:c||[],dealList:u,scaleRule:h,minLimit:f||15,dealIndex:p<0?0:p,scaleIndex:I?c.length-1:v,hasDiy:I,remindInfo:{cooperationInfo:m,copyInfo:y}})}))},switchTab:function(t){var e=t.currentTarget.dataset,i=e.area,a=e.id;if(e.diy)this.showDiyBox();else{var n=this.data,r=n.dealIndex,o=n.scaleIndex,s=n.dealList,l=n.scaleList;"dealIndex"===i?r=a:o=a;var u=s[r],c=u.minNumberPerOrder,d=u.maxNumberPerOrder,h=l[o].amount;h>=c&&h<=d?this.setData(function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},i,a)):h<c?this.toast("单次购买最少"+c+"张"):h>d&&this.toast("单次购买最多"+d+"张")}},showDiyBox:function(){var t=this.data,e=t.dealIndex,i=t.dealList,a=t.diyValue,n=t.minLimit,r=i[e].maxNumberPerOrder;this.setData({isShowDiyBox:!0,isInputValid:0===a.toString().length||a>=n&&a<=r,isConfirmEnable:a.toString().length>0&&a>=n&&a<=r})},cancleDiyBox:function(){var t=this.data.diyValue;this.setData({inputValue:t,isShowDiyBox:!1})},handleInput:function(t){var e=this.data,i=e.dealList,a=e.dealIndex,n=e.minLimit,r=i[a].maxNumberPerOrder,o=t.detail.value;this.setData({inputValue:o,isInputValid:0===o.length||o>=n&&o<=r,isConfirmEnable:o.length>0&&o>=n&&o<=r})},confirmDiyNum:function(){var t=this.data,e=t.isConfirmEnable,i=t.inputValue,a=t.scaleList,n=t.scaleRule,r=t.hasDiy;if(e){var o="",s="",l=!1,u=!0,c=!1,d=void 0;try{for(var h,f=n[Symbol.iterator]();!(u=(h=f.next()).done);u=!0){var m=h.value;if(i>=m.startAmount&&i<=m.endAmount){var y=m.scale,p=m.picture;o=y,s=p,l=!0;break}}}catch(t){c=!0,d=t}finally{try{!u&&f.return&&f.return()}finally{if(c)throw d}}if(!l){var v=n[n.length-1];o=v.scale,s=v.picture}r&&a.pop(),a.push({scale:o,picture:s,amount:i,isDiyItem:!0}),this.setData({isShowDiyBox:!1,scaleIndex:a.length-1,hasDiy:!0,diyValue:i,scaleList:a})}},copyText:function(t){var e=t.currentTarget.dataset.copy;wx.setClipboardData({data:e,success:function(){wx.showToast({title:"复制成功",icon:"none"})}})},submitScale:function(){var t=this.data,e=t.dealList,i=t.scaleList,n=t.dealIndex,r=t.scaleIndex,o=(t.hasDiy,e[n].dealId),s=i[r].amount;this.stats("b_movie_464f9y79_mc",{dealId:o,seat_n:s}),this.getOpenerEventChannel().emit("updateScaleInfo",{dealId:o,quantity:s}),a.goto(-1)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/scale-info.js'});require("pages/xuanfa/cloud-cinema/scale-info.js");$gwx42_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_20 || [];
function gz$gwx42_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_20=true;
var x=['./pages/xuanfa/cloud-cinema/service-explain.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_20_1()
var xAQ=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
xAQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/service-explain.wxml'] = [$gwx42_XC_20, './pages/xuanfa/cloud-cinema/service-explain.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/service-explain.wxml'] = $gwx42_XC_20( './pages/xuanfa/cloud-cinema/service-explain.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/service-explain";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/service-explain.js";define("pages/xuanfa/cloud-cinema/service-explain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";require("../constant/_image");getApp().MoviePage({val_cid:"",data:{explainImg:"https://obj.pipi.cn/festatic/common/image/4ab45bd7841fd76f3fe6bd2a425baf8b.png"}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/service-explain.js'});require("pages/xuanfa/cloud-cinema/service-explain.js");$gwx42_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_21 || [];
function gz$gwx42_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'bookingDateBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'bottom-modal'])
Z([3,'body'])
Z([[2,'>'],[[6],[[7],[3,'dateList']],[3,'length']],[1,0]])
Z([[7],[3,'dateList']])
Z([3,'index'])
Z([3,'onSelectBookingDate'])
Z([a,[3,'info-wrapper '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[1,'active'],[1,'']]])
Z([[7],[3,'item']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([3,'selected-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'selectedDate']],[3,'length']],[1,1]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_21=true;
var x=['./pages/xuanfa/component/booking-date-select/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_21_1()
var fCQ=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1,'isListenerTouch',1],[],e,s,gg)
var cDQ=_mz(z,'view',['catch:touchmove',3,'class',1,'slot',2],[],e,s,gg)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,6,e,s,gg)){hEQ.wxVkey=1
var oFQ=_v()
_(hEQ,oFQ)
var cGQ=function(lIQ,oHQ,aJQ,gg){
var eLQ=_mz(z,'view',['bind:tap',9,'class',1,'data-date',2,'data-index',3],[],lIQ,oHQ,gg)
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,13,lIQ,oHQ,gg)){bMQ.wxVkey=1
}
bMQ.wxXCkey=1
_(aJQ,eLQ)
return aJQ
}
oFQ.wxXCkey=2
_2z(z,7,cGQ,e,s,gg,oFQ,'item','index','index')
}
var oNQ=_n('view')
_rz(z,oNQ,'class',14,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,15,e,s,gg)){xOQ.wxVkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,16,e,s,gg)){oPQ.wxVkey=1
}
xOQ.wxXCkey=1
oPQ.wxXCkey=1
_(cDQ,oNQ)
hEQ.wxXCkey=1
_(fCQ,cDQ)
_(r,fCQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/booking-date-select/_index.wxml'] = [$gwx42_XC_21, './pages/xuanfa/component/booking-date-select/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/booking-date-select/_index.wxml'] = $gwx42_XC_21( './pages/xuanfa/component/booking-date-select/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/booking-date-select/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/booking-date-select/_index.js";define("pages/xuanfa/component/booking-date-select/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("../../constant/_image");getApp().MovieComponent({data:{closeIcon:e.closeIcon,timestamp:0,dateList:[],selectedDate:[],maxSelectDateCount:3},ready:function(){},methods:{showModal:function(t,e){this.selectComponent("#bookingDateBottomModal").showModal(),this.initData(t,e)},initData:function(t,e){var a=t.dateList,o=t.maxSelectDateCount;a=this.resetSelectedState(a,e),this.setData({dateList:a,maxSelectDateCount:o,selectedDate:e})},resetSelectedState:function(t,e){return t.map((function(t){return t.selected=!1,e.forEach((function(e){e.showDateDesc===t.showDateDesc&&(t.selected=!0)})),t}))},onSelectBookingDate:function(e){var a=e.currentTarget.dataset.date,o=this.data,s=o.selectedDate,i=o.dateList,n=o.maxSelectDateCount,c=void 0===n?3:n;if(!s)return s=[t({},a)],void this.setData({selectedDate:s});if(0===s.length||s.length>1)s=[t({},a)];else if(s&&1===s.length){if(s[0].showDateDesc===a.showDateDesc)s=[];else{var r=new Date(a.showDateDesc).getTime(),l=new Date(s[0].showDateDesc).getTime(),D=void 0,d=void 0;if(r<l?(D=r,d=l):(D=l,d=r),d-D>=864e5*c)return void this.toast("请选择三天以内的日期");s=[],i.forEach((function(t){var e=new Date(t.showDateDesc).getTime();D<=e&&e<=d&&s.push(t)}))}}i=this.resetSelectedState(i,s),this.setData({dateList:i,selectedDate:s})},submitSelectedDate:function(){var t=this.data.selectedDate;t&&0!==t.length?this.triggerEvent("onSelectedBookingDate",{selectedDate:t}):this.toast("请选择包场日期")},clearData:function(){this.setData({scrollViewHeight:510,remindMarginTop:0,timestamp:0,dateList:[],isShowError:!1})},onMaskTap:function(){this.clearData()},closeBottomModal:function(){this.selectComponent("#bookingDateBottomModal").hideModal(),this.clearData()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/booking-date-select/_index.js'});require("pages/xuanfa/component/booking-date-select/_index.js");$gwx42_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_22 || [];
function gz$gwx42_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_22=true;
var x=['./pages/xuanfa/component/celebrity-booking-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_22_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
}
cRQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/celebrity-booking-modal/_index.wxml'] = [$gwx42_XC_22, './pages/xuanfa/component/celebrity-booking-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/celebrity-booking-modal/_index.wxml'] = $gwx42_XC_22( './pages/xuanfa/component/celebrity-booking-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/celebrity-booking-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/celebrity-booking-modal/_index.js";define("pages/xuanfa/component/celebrity-booking-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../constant/_image"),i=require("../../constant/_celebrity"),a=require("../../_utils"),o=require("../../_celebrity"),r=getApp();r.MovieComponent({data:{closeIcon:e.closeIcon,isShow:!1,isShowActivityInfoView:!1,isShowTimeoutView:!1},methods:{showModal:function(e){var o=this,s=e.findShowStatus,c=e.lockSubmitOrderStatus,n=e.remainSecond,S=e.findShowCount,u=e.movieName,l=e.roleName,d=e.roleModifier,T=e.condition,m=e.celebrityAvatar,f=T||{},v=f.cityName,_=f.showTimeType,h=f.dateRangeStart,I=f.dateRangeEnd,D=!1,C="";if(s===i.FIND_SHOW_STATUS.WILL_START||s===i.FIND_SHOW_STATUS.FINDING)e.leftStatusDesc="正在为您搜索最优场次，是否继续包场",C="巡场中";else{if(s!==i.FIND_SHOW_STATUS.SUCCESS)return;0===S?(e.leftStatusDesc="正在为您搜索最优场次，是否继续包场",C="巡场中"):D=!0}if(D)if(c===i.LOCK_SUBMIT_STATUS.WILL_START||c===i.LOCK_SUBMIT_STATUS.LOCKING)e.leftStatusDesc="已为您找到",e.centerStatusDesc=(S||0)+"个最优场次，",e.RightStatusDesc="是否继续包场",C="锁座中，已有场次";else{if(c!==i.LOCK_SUBMIT_STATUS.LOCK_SUCCESS)return;if(n<=0)return;e.leftStatusDesc="已为您锁定场次座位，请在",e.centerStatusDesc=(0,a.formatCountdownTime)(n,!1),e.RightStatusDesc="内支付完成",C="锁座完成，待支付"}if(e.movieNameDesc="《"+u+"》",e.conditionDesc=i.SHOW_TIME_TYPE_DESC[_],l&&(e.movieNameDesc="《"+u+"》"+(d||"")+" "+(l||"")),v&&(e.conditionDesc=v+"/"+i.SHOW_TIME_TYPE_DESC[_]),h&&I){var w=h+"~"+I;h===I&&(w=h),e.conditionDesc=e.conditionDesc+"/"+w}m&&(e.celebrityAvatarUrl=r.img(m,110,110)),this.stats("view","b_movie_netrtjwd_mv",{status:C}),this.setData(t({isShow:!0,isShowActivityInfoView:!0},e),(function(){o.updatePayTime()}))},updatePayTime:function(){var t=this;this.timer&&(clearInterval(this.timer),this.timer=null),this.timer=setInterval((function(e){var o=t.data,r=o.lockSubmitOrderStatus,s=o.remainSecond,c=o.centerStatusDesc;r===i.LOCK_SUBMIT_STATUS.LOCK_SUCCESS&&(s>0?(s-=1,c=(0,a.formatCountdownTime)(s,!1),t.setData({remainSecond:s,centerStatusDesc:c})):(clearInterval(t.timer),t.setData({isShowActivityInfoView:!1,isShowTimeoutView:!0,lockSubmitOrderStatus:i.LOCK_SUBMIT_STATUS.LOCK_FAIL})))}),1e3)},onCancelActivityClick:function(){var t=this.data.activityCode;this.closeModal(),(0,o.cancelActivity)(t)},gotoActivityDetail:function(){var t=this.data,e=t.activityCode,i=t.orderId,a=t.dealId,o=t.totalTicketNumber;if(this.closeModal(),i)r.goto("/pages/xuanfa/celebrity/order-detail?orderId="+i);else{var s="activityCode="+e+"&dealId="+a+"&ticketNumber="+o;r.goto("/pages/xuanfa/celebrity/order-page?"+s)}},closeModal:function(){this.setData({isShow:!1,isShowActivityInfoView:!1,activityInfo:{}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/celebrity-booking-modal/_index.js'});require("pages/xuanfa/component/celebrity-booking-modal/_index.js");$gwx42_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_23 || [];
function gz$gwx42_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'cloudDetailBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'bottom-modal'])
Z([3,'body'])
Z([[2,'&&'],[[7],[3,'movieList']],[[2,'>'],[[6],[[7],[3,'movieList']],[3,'length']],[1,0]]])
Z([3,'onScrollMovie'])
Z([3,'onScrollToLower'])
Z([3,'movie-list-container'])
Z([3,'movie-scroll'])
Z([[7],[3,'scrollLeft']])
Z([[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'celebrityList']])
Z(z[13])
Z([3,'onSelectedCelebrity'])
Z([3,'celebrity-card'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'selectedCelebrity']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_23=true;
var x=['./pages/xuanfa/component/celebrity-movie-select/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_23_1()
var oTQ=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1,'isListenerTouch',1],[],e,s,gg)
var cUQ=_mz(z,'view',['catch:touchmove',3,'class',1,'slot',2],[],e,s,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,6,e,s,gg)){oVQ.wxVkey=1
var lWQ=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'bindscroll',7,'bindscrolltolower',1,'class',2,'id',3,'scrollLeft',4],[],e,s,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,12,e,s,gg)){aXQ.wxVkey=1
}
aXQ.wxXCkey=1
_(oVQ,lWQ)
var tYQ=_v()
_(oVQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_mz(z,'view',['catch:tap',17,'class',1,'data-index',2,'data-item',3],[],o2Q,b1Q,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,21,o2Q,b1Q,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
_(x3Q,f5Q)
return x3Q
}
tYQ.wxXCkey=2
_2z(z,15,eZQ,e,s,gg,tYQ,'item','index','index')
}
else{oVQ.wxVkey=2
}
oVQ.wxXCkey=1
_(oTQ,cUQ)
_(r,oTQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/celebrity-movie-select/_index.wxml'] = [$gwx42_XC_23, './pages/xuanfa/component/celebrity-movie-select/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/celebrity-movie-select/_index.wxml'] = $gwx42_XC_23( './pages/xuanfa/component/celebrity-movie-select/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/celebrity-movie-select/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/celebrity-movie-select/_index.js";define("pages/xuanfa/component/celebrity-movie-select/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=require("../../_celebrity"),i=require("../../constant/_image"),o=getApp();o.MovieComponent({data:{closeIcon:i.closeIcon,movieId:0,movieList:[],celebrityList:[],scrollLeft:0,selectedMovie:{},selectedCelebrity:{},loading:!0,isShowError:!1,page:1,paging:{},itemWidth:60,celebrityItemWidth:70},ready:function(){o.$systemInfo.windowWidth},methods:{showModal:function(t,e){var i=this,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],r=arguments[3];this.startTime=+new Date,this.stats("view","b_movie_j029mojb_mv"),this.selectComponent("#cloudDetailBottomModal").showModal();var a=!1,s=1;o&&o.length>0&&(a=!0,t=o.find((function(e){return Number(e.movieId)===Number(t.movieId)})),s=Math.ceil(o.length/10)),this.setData({movieId:t.id,selectedMovie:t,celebrityList:t.celebrityList||[],selectedCelebrity:e,movieList:o},(function(){i.resetMovieScrollLeft(),i.resetCelebrityScrollLeft()})),a||this.getMovieList(s,t.id,r)},getMovieList:function(t,r){var a=this,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,n=this.data,l=n.movieList,c=n.selectedMovie;this.setData({loading:!0});var d={movieId:r,offset:10*(t-1),limit:10,timestamp:s};(0,e.getMovieAndCelebrityList)(d).then((function(e){var r=e||{},s=r.data,n=r.paging;if(s&&s.movieList){var d=c,v=s.movieList.map((function(t){var e=t||{},r=e.celebrityList,a=e.imageUrl;if(t.imageUrl=o.img(a,140,196),t.movieId=Number(t.movieId||t.id),r&&r.length>0){var s=r.map((function(t){var e=(t||{}).celebrityAvatar;return t.celebrityAvatarUrl=e?o.img(e,120,120):i.defaultAvatarUrl,t}));t.celebrityList=s}return d&&Number(d.movieId)===t.movieId&&(d.celebrityList=t.celebrityList),t}));l=1===t?v:l.concat(v),c&&c.movieId||(d=l[0]),a.setData({selectedMovie:d,celebrityList:d.celebrityList||[],movieList:l,paging:n,page:t})}})).catch((function(t){a.setData({isShowError:!0}),a.reportError({message:"影人云包场 - 首页弹窗 - 获取热映列表失败",err:t})})).finally((function(){return a.setData({loading:!1})}))},onSelectedMovie:function(t){var e=this,i=t.currentTarget.dataset.index*this.data.itemWidth||1;this.setData({scrollLeft:i},(function(){e.viewReport()}))},onScrollMovie:function(t){var e=this,i=t.detail.scrollLeft,o=this.data,r=o.movieList,a=o.itemWidth,s=Math.round(i/a);s<0&&(s=0),s>r.length-1&&(s=r.length-1);var n=r[s];void 0!==n&&(this.timer&&(clearTimeout(this.timer),this.timer=null),this.timer=setTimeout((function(){e.resetMovieScrollLeft(),e.setData({celebrityList:n.celebrityList||[]})}),300),this.setData({selectedMovie:n,celebrityScrollLeft:0},(function(){e.viewReport()})))},resetMovieScrollLeft:function(){var t=this,e=this.data,i=e.selectedMovie,o=e.movieList,r=e.itemWidth,a=o.findIndex((function(t){return t.id===i.id}));a<0&&(a=0);var s=a*r;this.setData({scrollLeft:s},(function(){t.viewReport()}))},resetCelebrityScrollLeft:function(){var t=this,e=this.data,i=e.selectedMovie,o=e.selectedCelebrity,r=e.celebrityItemWidth,a=(i||{}).celebrityList;if(a&&a.length>0){var s=a.findIndex((function(t){return t.id===o.id}));this.setData({celebrityScrollLeft:s*r},(function(){t.viewReport()}))}},onScrollToLower:function(){var t=this.data,e=t.movieId,i=t.page,o=t.paging,r=o.hasMore,a=void 0===r||r,s=o.timestamp,n=void 0===s?0:s;a&&this.getMovieList(i+1,e,n)},onSelectedCelebrity:function(e){var i=this,o=this.data,r=o.selectedMovie,a=o.movieList,s=o.selectedCelebrity,n=o.paging.timestamp,l=void 0===n?0:n,c=e.currentTarget.dataset.item;if(s.id!==c.id){this.setData({selectedCelebrity:c});var d=t({},r,{id:r.id||r.movieId});this.stats("b_movie_j029mojb_mc"),setTimeout((function(){i.triggerEvent("onSelectedCelebrity",{movieInfo:d,celebrityInfo:c,movieList:a,catchMovieListTimestamp:l})}),350)}},doRefresh:function(){var t=this.data.movieId;this.getMovieList(1,t)},clearData:function(){this.setData({scrollViewHeight:510,remindMarginTop:0,title:"",timestamp:0,list:[],page:1,paging:{},isShowError:!1})},onMaskTap:function(){this.clearData()},closeBottomModal:function(){this.selectComponent("#cloudDetailBottomModal").hideModal(),this.clearData()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/celebrity-movie-select/_index.js'});require("pages/xuanfa/component/celebrity-movie-select/_index.js");$gwx42_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_24 || [];
function gz$gwx42_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'cloudDetailBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'bottom-modal'])
Z([3,'body'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'scrollToLower'])
Z([3,'scroll-wrapper'])
Z([1,100])
Z(z[2])
Z([a,[3,'height: '],[[7],[3,'scrollViewHeight']],[3,'px']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'onHandleHelp'])
Z([3,'help-count'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'helpCount']],[1,0]])
Z(z[17])
Z([[7],[3,'loading']])
Z([[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_24=true;
var x=['./pages/xuanfa/component/cloud-detail-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_24_1()
var o8Q=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1,'isListenerTouch',1],[],e,s,gg)
var c9Q=_mz(z,'view',['catch:touchmove',3,'class',1,'slot',2],[],e,s,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,6,e,s,gg)){o0Q.wxVkey=1
var aBR=_mz(z,'scroll-view',['enhanced',-1,'scrollY',-1,'bindscrolltolower',7,'class',1,'lowerThreshold',2,'showScrollbar',3,'style',4],[],e,s,gg)
var bER=_v()
_(aBR,bER)
var oFR=function(oHR,xGR,fIR,gg){
var hKR=_mz(z,'view',['catch:tap',14,'class',1,'data-item',2],[],oHR,xGR,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,17,oHR,xGR,gg)){oLR.wxVkey=1
}
var cMR=_v()
_(hKR,cMR)
if(_oz(z,18,oHR,xGR,gg)){cMR.wxVkey=1
}
oLR.wxXCkey=1
cMR.wxXCkey=1
_(fIR,hKR)
return fIR
}
bER.wxXCkey=2
_2z(z,12,oFR,e,s,gg,bER,'item','index','index')
var tCR=_v()
_(aBR,tCR)
if(_oz(z,19,e,s,gg)){tCR.wxVkey=1
}
var eDR=_v()
_(aBR,eDR)
if(_oz(z,20,e,s,gg)){eDR.wxVkey=1
}
tCR.wxXCkey=1
eDR.wxXCkey=1
_(o0Q,aBR)
}
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,21,e,s,gg)){lAR.wxVkey=1
}
o0Q.wxXCkey=1
lAR.wxXCkey=1
_(o8Q,c9Q)
_(r,o8Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/cloud-detail-modal/_index.wxml'] = [$gwx42_XC_24, './pages/xuanfa/component/cloud-detail-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/cloud-detail-modal/_index.wxml'] = $gwx42_XC_24( './pages/xuanfa/component/cloud-detail-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/cloud-detail-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/cloud-detail-modal/_index.js";define("pages/xuanfa/component/cloud-detail-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../_cloud-cinema"),e=require("../../constant/_image"),i=getApp();i.MovieComponent({properties:{movieId:{type:Number,value:0},movieName:{type:String,value:""}},data:{closeIcon:e.closeIcon,scrollViewHeight:510,remindMarginTop:0,title:"",timestamp:0,list:[],page:1,paging:{},loading:!0,isShowError:!1},ready:function(){},methods:{showModal:function(){this.startTime=+new Date,this.stats("view","b_movie_ks9h0hro_mv"),this.selectComponent("#cloudDetailBottomModal").showModal(),this.getDetailList(1)},getDetailList:function(e){var a=this,o=this.data,s=o.movieId,n=o.timestamp,r=o.list;this.setData({loading:!0}),(0,t.detailListV2)(s,n,e).then((function(t){var o=t.data,s=t.paging,n=t.success,l=t.code,c=t.errMsg;if(!n&&1200002===l)return a.toast(c||"已更新数据，请重新打开包场明细浮层"),void a.setData({paging:{hasMore:!1}});var m=o||{},g=m.listTitle,h=m.timestamp,p=m.list,u=(void 0===p?[]:p).map((function(t){return t.avatar=i.img(t.avatar,104,104),t})),d=1!==e?r.concat(u):u;a.getScrollViewHeight(d),a.setData({title:g,timestamp:h,list:d,page:e,paging:s,isShowError:!d||0===d.length})})).catch((function(t){a.setData({isShowError:!0}),a.reportError(t)})).finally((function(){return a.setData({loading:!1})}))},getScrollViewHeight:function(t){var e=255,a=0,o=i.$systemInfo.windowHeight-10-52,s=82*t.length;s<=e?a=e-s:e=s<=o?s:o,this.setData({scrollViewHeight:e,remindMarginTop:a})},reportStats:function(){var t=(+new Date-this.startTime)/1e3;this.stats("view","b_movie_yu1o12mx_mv",{viewtime:t})},clearData:function(){this.setData({scrollViewHeight:510,remindMarginTop:0,title:"",timestamp:0,list:[],page:1,paging:{},isShowError:!1})},onMaskTap:function(){this.reportStats(),this.clearData()},closeBottomModal:function(){this.selectComponent("#cloudDetailBottomModal").hideModal(),this.reportStats(),this.clearData()},scrollToLower:function(){var t=this.data,e=t.page,i=t.paging.hasMore;void 0!==i&&i&&this.getDetailList(e+1)},onHandleHelp:function(t){var e=t.currentTarget.dataset.item;this.stats("b_movie_5iknsewt_mc",{custom:{name:e.name}}),this.triggerEvent("onHandleHelp",{item:e})},gotoHelp:function(t){var e=t.currentTarget.dataset.item;this.stats("b_movie_qwluhuh0_mc",{custom:{name:e.name}}),this.triggerEvent("gotoHelp",{item:e})},doRefresh:function(){this.getDetailList(1)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/cloud-detail-modal/_index.js'});require("pages/xuanfa/component/cloud-detail-modal/_index.js");$gwx42_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_25 || [];
function gz$gwx42_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'params']],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'config-select'])
Z([[6],[[7],[3,'params']],[3,'options']])
Z([3,'index'])
Z([3,'selectOption'])
Z([a,[3,'option-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'params']],[3,'activeId']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'params']],[3,'activeId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_25=true;
var x=['./pages/xuanfa/component/config-select/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_25_1()
var lOR=_v()
_(r,lOR)
if(_oz(z,0,e,s,gg)){lOR.wxVkey=1
var aPR=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var tQR=_v()
_(aPR,tQR)
var eRR=function(oTR,bSR,xUR,gg){
var fWR=_mz(z,'view',['bind:tap',5,'class',1,'data-id',2],[],oTR,bSR,gg)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,8,oTR,bSR,gg)){cXR.wxVkey=1
}
cXR.wxXCkey=1
_(xUR,fWR)
return xUR
}
tQR.wxXCkey=2
_2z(z,3,eRR,e,s,gg,tQR,'item','index','index')
_(lOR,aPR)
}
lOR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/config-select/_index.wxml'] = [$gwx42_XC_25, './pages/xuanfa/component/config-select/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/config-select/_index.wxml'] = $gwx42_XC_25( './pages/xuanfa/component/config-select/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/config-select/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/config-select/_index.js";define("pages/xuanfa/component/config-select/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../constant/_image");getApp().MovieComponent({properties:{params:{type:Object,value:{}}},data:{checkIcon:e.checkIcon,closeIcon:e.closeIcon},methods:{selectOption:function(e){var t=this.properties.params,a=t.options,c=t.area,r=e.currentTarget.dataset.id,n=a.find((function(e){return e.id===r}));this.triggerEvent("selectCallback",{area:c,selectedOption:n})},closeSelect:function(){var e=this.data.params.area;this.triggerEvent("closeSelectDialog",{area:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/config-select/_index.js'});require("pages/xuanfa/component/config-select/_index.js");$gwx42_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_26 || [];
function gz$gwx42_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'originPrice']],[[2,'!='],[[7],[3,'price']],[[7],[3,'originPrice']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_26=true;
var x=['./pages/xuanfa/component/custom-price/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_26_1()
var oZR=_v()
_(r,oZR)
if(_oz(z,0,e,s,gg)){oZR.wxVkey=1
}
oZR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/custom-price/_index.wxml'] = [$gwx42_XC_26, './pages/xuanfa/component/custom-price/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/custom-price/_index.wxml'] = $gwx42_XC_26( './pages/xuanfa/component/custom-price/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/custom-price/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/custom-price/_index.js";define("pages/xuanfa/component/custom-price/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{price:{type:null,value:0,observer:function(e){this.format(e)}},originPrice:String,themeStyle:String},data:{integerPrice:"0",decimalPrice:"00"},methods:{format:function(e){if(e){var i=Math.round(100*e)/100,t=(i=""+i.toFixed(2)).split(".");this.setData({price:Number(i),integerPrice:t[0]||"",decimalPrice:t[1]||""})}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/custom-price/_index.js'});require("pages/xuanfa/component/custom-price/_index.js");$gwx42_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_27 || [];
function gz$gwx42_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_27=true;
var x=['./pages/xuanfa/component/exception/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_27_1()
var o2R=_v()
_(r,o2R)
if(_oz(z,0,e,s,gg)){o2R.wxVkey=1
}
o2R.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/exception/_index.wxml'] = [$gwx42_XC_27, './pages/xuanfa/component/exception/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/exception/_index.wxml'] = $gwx42_XC_27( './pages/xuanfa/component/exception/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/exception/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/exception/_index.js";define("pages/xuanfa/component/exception/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{type:{type:Number,value:0},errMsg:{type:String,value:""},visible:{type:Boolean,value:!1}},attached:function(){this.getNetworkType()},methods:{doRefresh:function(){this.triggerEvent("refresh",!0)},getNetworkType:function(){var e=this;try{wx.getNetworkType({success:function(t){var r="none"===t.networkType;r&&e.setData({visible:r,type:2})}})}catch(e){this.reportError(e)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/exception/_index.js'});require("pages/xuanfa/component/exception/_index.js");$gwx42_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_28 || [];
function gz$gwx42_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'helpDetailBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'help-detail-modal'])
Z([3,'body'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'scrollToLower'])
Z([3,'scroll-wrapper'])
Z([1,100])
Z(z[2])
Z([[6],[[7],[3,'paging']],[3,'total']])
Z([[7],[3,'loading']])
Z([[7],[3,'isShowError']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_28=true;
var x=['./pages/xuanfa/component/help-detail-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_28_1()
var a4R=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1,'isListenerTouch',1],[],e,s,gg)
var t5R=_mz(z,'view',['catch:touchmove',3,'class',1,'slot',2],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,6,e,s,gg)){e6R.wxVkey=1
var o8R=_mz(z,'scroll-view',['enhanced',-1,'scrollY',-1,'bindscrolltolower',7,'class',1,'lowerThreshold',2,'showScrollbar',3],[],e,s,gg)
var x9R=_v()
_(o8R,x9R)
if(_oz(z,11,e,s,gg)){x9R.wxVkey=1
}
var o0R=_v()
_(o8R,o0R)
if(_oz(z,12,e,s,gg)){o0R.wxVkey=1
}
x9R.wxXCkey=1
o0R.wxXCkey=1
_(e6R,o8R)
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,13,e,s,gg)){b7R.wxVkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
_(a4R,t5R)
_(r,a4R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/help-detail-modal/_index.wxml'] = [$gwx42_XC_28, './pages/xuanfa/component/help-detail-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/help-detail-modal/_index.wxml'] = $gwx42_XC_28( './pages/xuanfa/component/help-detail-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/help-detail-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/help-detail-modal/_index.js";define("pages/xuanfa/component/help-detail-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../_cloud-cinema"),a=require("../../constant/_image"),i=getApp();i.MovieComponent({data:{closeIcon:a.closeIcon,movieName:"",timestamp:0,list:[],page:1,paging:{},loading:!0,isShowError:!1},ready:function(){},methods:{showModal:function(t){var a=this,i=t||{},e=i.avatar,o=i.movieName,n=i.name,s=i.rankId,r=i.movieId;this.startTime=+new Date,this.stats("view","b_movie_pdu9gqrh_mv",{custom:{name:n}}),this.setData({movieId:r,avatar:e,movieName:o,name:n,rankId:s},(function(){a.getDetailList(1)})),this.selectComponent("#helpDetailBottomModal").showModal()},getDetailList:function(a){var e=this,o=this.data,n=o.movieId,s=o.timestamp,r=o.list,m=o.rankId;(0,t.additionList)(n,m,s,a).then((function(t){var o=t.data,n=t.paging,s=o||{},m=s.timestamp,l=s.list,c=void 0===l?[]:l,h=s.totalOrder,d=c.map((function(t){return t.avatar=i.img(t.avatar,64,64),t})),p=1!==a?r.concat(d):d;e.setData({timestamp:m,list:p,page:a,paging:n,totalOrder:h,isShowError:!p||0===p.length})})).catch((function(t){e.reportError(t),e.setData({isShowError:!0})})).finally((function(){return e.setData({loading:!1})}))},reportStats:function(){var t=(+new Date-this.startTime)/1e3;this.stats("view","b_movie_uwpju5pf_mv",{viewtime:t})},clearData:function(){this.setData({scrollViewHeight:510,remindMarginTop:0,title:"",timestamp:0,list:[],page:1,paging:{},isShowError:!1})},onMaskTap:function(){this.reportStats(),this.clearData()},closeBottomModal:function(){this.selectComponent("#helpDetailBottomModal").hideModal(),this.reportStats(),this.clearData()},scrollToLower:function(){var t=this.data,a=t.page,i=t.paging.hasMore;void 0!==i&&i&&this.getDetailList(a+1)},gotoHelp:function(){var t=this.data,a=t.avatar,i=t.name,e=t.rankId;this.stats("b_movie_wmvpi841_mc",{custom:{name:i}}),this.triggerEvent("gotoHelp",{item:{avatar:a,name:i,rankId:e}})},doRefresh:function(){this.getDetailList(1)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/help-detail-modal/_index.js'});require("pages/xuanfa/component/help-detail-modal/_index.js");$gwx42_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_29 || [];
function gz$gwx42_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list \x26\x26 list.length \x3e 0'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'clipBoard']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_29=true;
var x=['./pages/xuanfa/component/instructions/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_29_1()
var cBS=_v()
_(r,cBS)
if(_oz(z,0,e,s,gg)){cBS.wxVkey=1
var hCS=_v()
_(cBS,hCS)
var oDS=function(oFS,cES,lGS,gg){
var tIS=_v()
_(lGS,tIS)
if(_oz(z,3,oFS,cES,gg)){tIS.wxVkey=1
}
tIS.wxXCkey=1
return lGS
}
hCS.wxXCkey=2
_2z(z,1,oDS,e,s,gg,hCS,'item','index','index')
}
cBS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/instructions/_index.wxml'] = [$gwx42_XC_29, './pages/xuanfa/component/instructions/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/instructions/_index.wxml'] = $gwx42_XC_29( './pages/xuanfa/component/instructions/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/instructions/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/instructions/_index.js";define("pages/xuanfa/component/instructions/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../constant/_image");getApp().MovieComponent({properties:{instructions:{type:Array,value:[],observer:function(t){var e=t.map((function(t){if(t.important){var e=t.title.split("*");e&&e.length>1&&(t.leftT=e[0],t.rightT=e[1])}return t}));this.setData({list:e})}},instructionsStyle:{type:String,value:""}},data:{copyIcon:t.copyIcon,list:[]},methods:{copyText:function(t){var e=t.currentTarget.dataset.copy;wx.setClipboardData({data:e,success:function(){wx.showToast({title:"复制成功",icon:"none"})}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/instructions/_index.js'});require("pages/xuanfa/component/instructions/_index.js");$gwx42_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_30 || [];
function gz$gwx42_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'marquee-wrapper'])
Z([[6],[[7],[3,'list']],[[7],[3,'nextIndex']]])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_30=true;
var x=['./pages/xuanfa/component/marquee/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_30_1()
var bKS=_n('view')
_rz(z,bKS,'class',0,e,s,gg)
var oLS=_v()
_(bKS,oLS)
if(_oz(z,1,e,s,gg)){oLS.wxVkey=1
}
var xMS=_v()
_(bKS,xMS)
if(_oz(z,2,e,s,gg)){xMS.wxVkey=1
}
oLS.wxXCkey=1
xMS.wxXCkey=1
_(r,bKS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/marquee/_index.wxml'] = [$gwx42_XC_30, './pages/xuanfa/component/marquee/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/marquee/_index.wxml'] = $gwx42_XC_30( './pages/xuanfa/component/marquee/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/marquee/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/marquee/_index.js";define("pages/xuanfa/component/marquee/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../constant/_image");getApp().MovieComponent({properties:{marqueeList:{type:Array,value:[],observer:function(t){var e=this;this.timer&&this.clearTimer(),this.setData({list:t},(function(){e.startAnimation()}))}}},data:{rightArrowDark:t.rightArrowDark,currentIndex:0,nextIndex:1,startAnimation:!1,list:[]},methods:{startAnimation:function(){var t=this.data,e=t.currentIndex,i=t.nextIndex,n=t.list;if(n&&0!==n.length){var r=this;this.timer=setTimeout((function(){r.setData({startAnimation:!0},(function(){setTimeout((function(){e<n.length-1?(i=(e+=1)+1)>n.length-1&&(i=0):i=(e=0)+1,r.setData({currentIndex:e,nextIndex:i,startAnimation:!1},(function(){r.startAnimation()}))}),250)}))}),2e3)}},clearTimer:function(){clearTimeout(this.timer),this.timer=null,this.setData({currentIndex:0,nextIndex:1})},showCloudDetailModal:function(){this.triggerEvent("clickDetail")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/marquee/_index.js'});require("pages/xuanfa/component/marquee/_index.js");$gwx42_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_31 || [];
function gz$gwx42_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'params']],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'movie-version-select'])
Z([[6],[[7],[3,'params']],[3,'options']])
Z([3,'index'])
Z([3,'selectOption'])
Z([3,'option-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'b_moviepro_f4n6gaxy_mv'])
Z([[2,'+'],[1,'movie-version-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'type',[[6],[[7],[3,'item']],[3,'id']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'params']],[3,'activeId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_31=true;
var x=['./pages/xuanfa/component/movie-version-select/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_31_1()
var fOS=_v()
_(r,fOS)
if(_oz(z,0,e,s,gg)){fOS.wxVkey=1
var cPS=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var hQS=_v()
_(cPS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_mz(z,'view',['data-no_repeat_view',-1,'bind:tap',5,'class',1,'data-id',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5],[],oTS,cSS,gg)
var eXS=_v()
_(tWS,eXS)
if(_oz(z,11,oTS,cSS,gg)){eXS.wxVkey=1
}
eXS.wxXCkey=1
_(lUS,tWS)
return lUS
}
hQS.wxXCkey=2
_2z(z,3,oRS,e,s,gg,hQS,'item','index','index')
_(fOS,cPS)
}
fOS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/movie-version-select/_index.wxml'] = [$gwx42_XC_31, './pages/xuanfa/component/movie-version-select/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/movie-version-select/_index.wxml'] = $gwx42_XC_31( './pages/xuanfa/component/movie-version-select/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/movie-version-select/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/movie-version-select/_index.js";define("pages/xuanfa/component/movie-version-select/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{movieId:{type:null,value:""},params:{type:Object,value:{}}},data:{checkIcon:"https://obj.pipi.cn/festatic/common/image/d2c3609ab74b564a143f879a6f56f2df.png",closeIcon:"https://obj.pipi.cn/festatic/common/image/d8a3e83d2fabe79cb91ae23b99064c3f.png"},methods:{selectOption:function(e){var t=this.properties,a=t.params,i=t.movieId,o=a||{},c=o.options,n=o.area,s=e.currentTarget.dataset.id,p=c.find((function(e){return e.id===s}));this.stats("b_moviepro_f4n6gaxy_mc",{movie_id:i,type:s}),this.triggerEvent("selectCallback",{area:n,selectedOption:p})},closeSelect:function(){var e=this.data.params.area;this.triggerEvent("closeSelectDialog",{area:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/movie-version-select/_index.js'});require("pages/xuanfa/component/movie-version-select/_index.js");$gwx42_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_32 || [];
function gz$gwx42_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'receiveRecordList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_32=true;
var x=['./pages/xuanfa/component/receive-list/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_32_1()
var oZS=_v()
_(r,oZS)
if(_oz(z,0,e,s,gg)){oZS.wxVkey=1
}
oZS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/receive-list/_index.wxml'] = [$gwx42_XC_32, './pages/xuanfa/component/receive-list/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/receive-list/_index.wxml'] = $gwx42_XC_32( './pages/xuanfa/component/receive-list/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/receive-list/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/receive-list/_index.js";define("pages/xuanfa/component/receive-list/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../_cloud-cinema");getApp().MovieComponent({properties:{activityCode:{type:String,value:""},orderId:{type:String,value:""},bgColor:{type:String,value:"rgba(0, 0, 0, .15)"},textColor:{type:String,value:"#fff"}},data:{offset:0,receiveRecordList:[],timestamp:null,hasMore:!0},attached:function(){this.getReceiveList()},methods:{getReceiveList:function(){var t=this,i=this.properties,r=i.activityCode,a=i.orderId,o=this.data,s=o.offset,c=o.timestamp;o.hasMore&&(0,e.fetchReceiveList)(r,a,s,20,c).then((function(e){if(e&&e.paging&&e.data){var i=e.paging,r=e.data,a=r.time,o=r.receiveRecordList,s=void 0===o?[]:o,c=i.offset,n=i.limit,d=i.hasMore;t.setData({hasMore:d,timestamp:a,offset:c+n,receiveRecordList:t.data.receiveRecordList.concat(s)})}})).catch((function(e){return t.reportError(e)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/receive-list/_index.js'});require("pages/xuanfa/component/receive-list/_index.js");$gwx42_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_33 || [];
function gz$gwx42_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMaskTap'])
Z([3,'bottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'bottom-modal'])
Z([3,'body'])
Z([[2,'||'],[[6],[[7],[3,'refund']],[3,'totalRefundMoney']],[1,0]])
Z([3,'refund-dialog'])
Z([[6],[[7],[3,'refund']],[3,'refundList']])
Z([3,'index'])
Z([3,'detail'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'money']],[1,0]])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'refundStatus']],[3,'fail']]],[1,'refund-item'],[1,'refund-fail']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'refundStatus']],[3,'fail']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_33=true;
var x=['./pages/xuanfa/component/refund-detail-dialog/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_33_1()
var o2S=_mz(z,'bottomModal',['bind:onMaskTap',0,'id',1,'isListenerTouch',1],[],e,s,gg)
var f3S=_mz(z,'view',['catch:touchmove',3,'class',1,'slot',2],[],e,s,gg)
var c4S=_mz(z,'custom-price',['price',6,'themeStyle',1],[],e,s,gg)
_(f3S,c4S)
var h5S=_v()
_(f3S,h5S)
var o6S=function(o8S,c7S,l9S,gg){
var tAT=_n('view')
_rz(z,tAT,'class',10,o8S,c7S,gg)
var bCT=_mz(z,'custom-price',['price',11,'themeStyle',1],[],o8S,c7S,gg)
_(tAT,bCT)
var eBT=_v()
_(tAT,eBT)
if(_oz(z,13,o8S,c7S,gg)){eBT.wxVkey=1
}
eBT.wxXCkey=1
_(l9S,tAT)
return l9S
}
h5S.wxXCkey=4
_2z(z,8,o6S,e,s,gg,h5S,'item','index','index')
_(o2S,f3S)
_(r,o2S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/refund-detail-dialog/_index.wxml'] = [$gwx42_XC_33, './pages/xuanfa/component/refund-detail-dialog/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/refund-detail-dialog/_index.wxml'] = $gwx42_XC_33( './pages/xuanfa/component/refund-detail-dialog/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/refund-detail-dialog/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/refund-detail-dialog/_index.js";define("pages/xuanfa/component/refund-detail-dialog/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=require("../../constant/_image"),e=require("../../constant/_index");getApp().MovieComponent({properties:{refund:{type:Object,value:{}}},data:{closeIcon:o.closeIcon,phoneIconGrey:o.phoneIconGrey,CUSTOMER_PHONE:e.CUSTOMER_PHONE,refundStatus:e.refundStatus},ready:function(){},methods:{showModal:function(){this.stats("view","b_movie_3dyan2di_mv"),this.selectComponent("#bottomModal").showModal()},closeBottomModal:function(){this.selectComponent("#bottomModal").hideModal()},callPhone:function(){wx.makePhoneCall({phoneNumber:e.CUSTOMER_PHONE})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/refund-detail-dialog/_index.js'});require("pages/xuanfa/component/refund-detail-dialog/_index.js");$gwx42_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_34 || [];
function gz$gwx42_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'selected-cinema-container'])
Z([3,'viewReport'])
Z([3,'cinemas-list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'cinemas']])
Z(z[5])
Z([[7],[3,'isEdit']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_34=true;
var x=['./pages/xuanfa/component/selected-cinema/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_34_1()
var xET=_v()
_(r,xET)
if(_oz(z,0,e,s,gg)){xET.wxVkey=1
var oFT=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var fGT=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',3,'class',1],[],e,s,gg)
var cHT=_v()
_(fGT,cHT)
var hIT=function(cKT,oJT,oLT,gg){
var aNT=_v()
_(oLT,aNT)
if(_oz(z,9,cKT,oJT,gg)){aNT.wxVkey=1
}
aNT.wxXCkey=1
return oLT
}
cHT.wxXCkey=2
_2z(z,7,hIT,e,s,gg,cHT,'item','index','index')
_(oFT,fGT)
_(xET,oFT)
}
xET.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/selected-cinema/_index.wxml'] = [$gwx42_XC_34, './pages/xuanfa/component/selected-cinema/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/selected-cinema/_index.wxml'] = $gwx42_XC_34( './pages/xuanfa/component/selected-cinema/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/selected-cinema/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/selected-cinema/_index.js";define("pages/xuanfa/component/selected-cinema/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../constant/_image");getApp().MovieComponent({properties:{isShow:{type:Boolean,value:!1},cinemas:{type:Array,value:[]},onClose:{type:null},onDeleteItem:{type:null},isEdit:{type:Boolean,value:!1,observer:function(e){this.setData({isEdit:e})}},isBottomHeight:{type:Boolean,value:!1}},data:{closeIcon:e.closeIcon,bottomHeight:"0",isEdit:!1},attached:function(){var e="0";this.properties.isBottomHeight&&(e="calc(env(safe-area-inset-bottom) + 120rpx)"),this.setData({bottomHeight:e})},methods:{deleteCinema:function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("deleteSelected",{cinema:t})},closeSelect:function(){this.triggerEvent("closeSelectDialog",{})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/selected-cinema/_index.js'});require("pages/xuanfa/component/selected-cinema/_index.js");$gwx42_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_35 || [];
function gz$gwx42_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'selected-city'])
Z([[7],[3,'cityList']])
Z([3,'index'])
Z([[7],[3,'isEdit']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_35=true;
var x=['./pages/xuanfa/component/selected-city/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_35_1()
var ePT=_v()
_(r,ePT)
if(_oz(z,0,e,s,gg)){ePT.wxVkey=1
var bQT=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oRT=_v()
_(bQT,oRT)
var xST=function(fUT,oTT,cVT,gg){
var oXT=_v()
_(cVT,oXT)
if(_oz(z,5,fUT,oTT,gg)){oXT.wxVkey=1
}
oXT.wxXCkey=1
return cVT
}
oRT.wxXCkey=2
_2z(z,3,xST,e,s,gg,oRT,'item','index','index')
_(ePT,bQT)
}
ePT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/selected-city/_index.wxml'] = [$gwx42_XC_35, './pages/xuanfa/component/selected-city/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/selected-city/_index.wxml'] = $gwx42_XC_35( './pages/xuanfa/component/selected-city/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/selected-city/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/selected-city/_index.js";define("pages/xuanfa/component/selected-city/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../constant/_image");getApp().MovieComponent({properties:{isShow:{type:Boolean,value:!1},isEdit:{type:Boolean,value:!1},cities:{type:Array,value:[]}},data:{closeIcon:e.closeIcon},observers:{cities:function(e){var t=[];e.forEach((function(e){e.nm.length>5&&(e.isLongCityName=!0,e.nameLine1=e.nm.slice(0,5),e.nameLine2=e.nm.slice(5)),t.push(e)})),t.length%3==2&&t.push({isPlaceholder:!0}),this.setData({cityList:t})}},methods:{deleteCinema:function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("deleteSelectedCity",{city:t})},closeSelect:function(){this.triggerEvent("closeSelectDialog",{})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/selected-city/_index.js'});require("pages/xuanfa/component/selected-city/_index.js");$gwx42_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_36 || [];
function gz$gwx42_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_36=true;
var x=['./pages/xuanfa/component/selected-poster/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_36_1()
var oZT=_v()
_(r,oZT)
if(_oz(z,0,e,s,gg)){oZT.wxVkey=1
}
oZT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = [$gwx42_XC_36, './pages/xuanfa/component/selected-poster/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = $gwx42_XC_36( './pages/xuanfa/component/selected-poster/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/selected-poster/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/selected-poster/_index.js";define("pages/xuanfa/component/selected-poster/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{isShow:{type:Boolean,value:!1},posters:{type:Array,value:[]},selectedPoster:{type:Object,value:{},observer:function(t){var o=e.$systemInfo.windowWidth,i=o/375,r=Math.floor(60*i),n=Math.floor(80*i),s=t&&t.index?t.index*r-o/2+n/2:0;this.setData({scrollLeft:s})}}},data:{scrollLeft:0},methods:{selectedItem:function(e){var t=e.currentTarget.dataset,o=t.item,i=t.index;this.triggerEvent("selectedItem",{item:o,index:i})},confirmSelected:function(){this.triggerEvent("confirmSelected")},closeSelect:function(){this.triggerEvent("closeDialog")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/selected-poster/_index.js'});require("pages/xuanfa/component/selected-poster/_index.js");$gwx42_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_37 || [];
function gz$gwx42_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomModal'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_37=true;
var x=['./pages/xuanfa/component/show-my-cloud/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_37_1()
var a2T=_mz(z,'bottomModal',['id',0,'isListenerTouch',1],[],e,s,gg)
_(r,a2T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/show-my-cloud/_index.wxml'] = [$gwx42_XC_37, './pages/xuanfa/component/show-my-cloud/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/show-my-cloud/_index.wxml'] = $gwx42_XC_37( './pages/xuanfa/component/show-my-cloud/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/show-my-cloud/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/show-my-cloud/_index.js";define("pages/xuanfa/component/show-my-cloud/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=require("../../constant/_image");getApp().MovieComponent({data:{closeIcon:o.closeIcon},methods:{handleBottomModalShow:function(){this.selectComponent("#bottomModal").showModal()},closeBottomModal:function(){this.selectComponent("#bottomModal").hideModal()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/show-my-cloud/_index.js'});require("pages/xuanfa/component/show-my-cloud/_index.js");$gwx42_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_38 || [];
function gz$gwx42_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cloudOrderDetailBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'ticket-dialog'])
Z([3,'body'])
Z([3,'dialog-content'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'list']]],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'viewReport'])
Z([3,'ticket-list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[9])
Z([[7],[3,'isFailType']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_38=true;
var x=['./pages/xuanfa/component/ticket-dialog/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_38_1()
var e4T=_mz(z,'bottomModal',['id',0,'isListenerTouch',1],[],e,s,gg)
var b5T=_mz(z,'view',['catch:touchmove',2,'class',1,'slot',2],[],e,s,gg)
var o6T=_n('view')
_rz(z,o6T,'class',5,e,s,gg)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,6,e,s,gg)){x7T.wxVkey=1
var o8T=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',7,'class',1],[],e,s,gg)
var f9T=_v()
_(o8T,f9T)
var c0T=function(oBU,hAU,cCU,gg){
var lEU=_v()
_(cCU,lEU)
if(_oz(z,13,oBU,hAU,gg)){lEU.wxVkey=1
}
lEU.wxXCkey=1
return cCU
}
f9T.wxXCkey=2
_2z(z,11,c0T,e,s,gg,f9T,'item','index','index')
_(x7T,o8T)
}
else{x7T.wxVkey=2
}
x7T.wxXCkey=1
_(b5T,o6T)
_(e4T,b5T)
_(r,e4T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.wxml'] = [$gwx42_XC_38, './pages/xuanfa/component/ticket-dialog/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.wxml'] = $gwx42_XC_38( './pages/xuanfa/component/ticket-dialog/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/ticket-dialog/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/ticket-dialog/_index.js";define("pages/xuanfa/component/ticket-dialog/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../constant/_image"),e=require("../../_celebrity"),i=require("../../../../scripts/utils"),s=require("../../constant/_celebrity");getApp().MovieComponent({properties:{},data:{closeIcon:t.closeIcon,noDataIcon:t.noThingIcon,isFailType:!1,loading:!0,title:"",titleDesc:"",list:[],key:"",orderDetail:{}},methods:{showModal:function(t,e){var i=this;this.setData({key:t,orderDetail:e,list:[],loading:!0},(function(){i.selectComponent("#cloudOrderDetailBottomModal").showModal(),i.fetchOrderTicketList(t,e)}))},fetchOrderTicketList:function(t,e){"failTicketDesc"===t?(this.stats("b_movie_uvmiocoa_mc"),this.fetchOrderTicketFailList(e)):(this.stats("b_movie_m5n9jh2u_mc"),this.fetchOrderTicketSuccessList(e))},fetchOrderTicketSuccessList:function(t){var o=this,r=t||{},a=r.activityId,c=r.status===s.ORDER_STATUS.WAITINGPAY,n=c?"包场明细":"出票成功",u="",l=[];(0,e.orderTicketList)(a).then((function(t){var e=t||{},s=e.success,r=e.data;if(s){var a=r||{},m=a.realTotalShowNum,d=a.ticketIssueTotalCount,h=a.actualPayAmount,f=a.showTicketList;u=m+"场，共"+d+"张票, "+(c?"需付":"实付")+"金额"+h+"元",l=(void 0===f?[]:f).map((function(t){return t.ticketCount=t.ticketPassCount,t.ticketAmount=t.sumPrice,t.showTimeDesc=(t.showTime&&(0,i.formatDate)(t.showTime,"yyyy年M月d日 hh:mm"))+"-"+(t.showTime&&(0,i.formatDate)(t.showEndTime,"hh:mm")),t}))}else o.reportError({message:"影人云包场 - 订单详情 - 出票成功明细接口返回false"});o.setData({title:n,titleDesc:u,list:l,isFailType:!1,loading:!1})})).catch((function(t){o.setData({list:l,loading:!1}),o.reportError({message:"影人云包场 - 订单详情 - 出票成功明细异常",err:t})}))},fetchOrderTicketFailList:function(t){var o=this,r=(t||{}).activityId,a="",c=[];(0,e.orderTicketFailList)(r).then((function(t){var e=t||{},r=e.success,n=e.data;if(r){var u,l=n||{},m=l.seatCount,d=l.refundTotal,h=l.refundStatus,f=l.refundShowList,T=void 0===f?[]:f;u=h===s.REFUND_STATUS.SUCCESS?"已退回原支付账户":s.REFUND_STATUS_NAME_MAP[h],a="共"+m+"张票，"+d+"元"+u,c=T.map((function(t){t.ticketCount=t.issueFailSeatCount,t.ticketAmount=t.issueFailSumPrice,t.versionDesc=""+(t.language||"")+(t.version||""),t.showTimeDesc=(t.showTime&&(0,i.formatDate)(t.showTime,"yyyy年M月d日 hh:mm"))+"-"+(t.showEndTime&&(0,i.formatDate)(t.showEndTime,"hh:mm"));var e=t.seatList.reduce((function(t,e){var i=e||{},s=i.rowId,o=i.columnId;return t[s]||(t[s]=new Set),t[s].add(o),t}),{});return t.resSeatList=Object.keys(e).map((function(t){return{rowName:t+"排",columnsName:""+Array.from(e[t]).map((function(t){return t+"座"})).join("、")}})),t}))}else o.reportError({message:"影人云包场 - 订单详情 - 出票失败明细接口返回false"});o.setData({title:"出票失败",titleDesc:a,list:c,isFailType:!0,loading:!1})})).catch((function(t){o.setData({list:c,loading:!1}),o.reportError({message:"影人云包场 - 订单详情 - 出票失败明细异常",err:t})}))},doRefresh:function(){var t=this.data,e=t.key,i=t.orderDetail;this.fetchOrderTicketList(e,i)},closeSelect:function(){this.selectComponent("#cloudOrderDetailBottomModal").hideModal()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/ticket-dialog/_index.js'});require("pages/xuanfa/component/ticket-dialog/_index.js");$gwx42_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_39 || [];
function gz$gwx42_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_39=true;
var x=['./pages/xuanfa/component/transfer-coupon-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_39_1()
var tGU=_v()
_(r,tGU)
if(_oz(z,0,e,s,gg)){tGU.wxVkey=1
}
tGU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/transfer-coupon-modal/_index.wxml'] = [$gwx42_XC_39, './pages/xuanfa/component/transfer-coupon-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/transfer-coupon-modal/_index.wxml'] = $gwx42_XC_39( './pages/xuanfa/component/transfer-coupon-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/transfer-coupon-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/transfer-coupon-modal/_index.js";define("pages/xuanfa/component/transfer-coupon-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=Object.assign||function(o){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(o[a]=n[a])}return o},t=require("../../constant/_image"),n=require("../../_cloud-cinema");getApp().MovieComponent({data:{closeIcon:t.closeIcon,isShow:!1,chiefBonusManualTopTxt:"“立即转赠红包”无需手动分享，系统自动将未领取的观影红包",chiefBonusManualTopBoldTxt:"全部转化为满座包场红包全平台投放。",chiefBonusManualTxt:"1、满座包场红包有效期5分钟，若用户领取后未在5分钟内使用，系统将自动回收，并进行二次投放，直至红包使用，全部助力票房增长。\n2、转赠生效后，无法使用分享发券功能。"},methods:{showModal:function(t,n){this.stats("view","b_moviepro_pprho679_mv",{order_id:t}),this.setData(o({isShow:!0,orderId:t},n))},onCancelBonusClick:function(){this.stats("b_moviepro_r5zkvka1_mc"),this.closeModal()},onManualConversionClick:function(){var o=this,t=this.data.orderId;this.stats("b_moviepro_4z22b9t2_mc",{order_id:t}),(0,n.manualConversion)(t).then((function(n){var a=n||{},s=a.success,e=a.data,i=a.errMsg,r=e||{},c=r.manualStatus,u=r.manualMsg,l=void 0===u?"":u;s&&c?(o.toast(l),o.triggerEvent("onManualConversion",{orderId:t}),o.closeModal()):o.toast(i||"红包转赠失败，请稍后再试")})).catch((function(t){o.toast("红包转赠失败，请稍后再试")}))},closeModal:function(){this.setData({isShow:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/transfer-coupon-modal/_index.js'});require("pages/xuanfa/component/transfer-coupon-modal/_index.js");$gwx42_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_40 || [];
function gz$gwx42_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initPage'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'&&'],[[2,'!'],[[7],[3,'SenderInfoLoading']]],[[2,'!'],[[7],[3,'isCouponInfoLoading']]]])
Z([3,'coupon'])
Z([a,[3,'background: '],[[7],[3,'backgroundColor']]])
Z([[2,'!'],[[7],[3,'backgroundImageUrl']]])
Z([[7],[3,'marqueeShowStatus']])
Z([[2,'||'],[[7],[3,'activityCode']],[1,'']])
Z([[2,'||'],[[7],[3,'marqueeBackgroundColor']],[1,'']])
Z([[2,'||'],[[7],[3,'marqueeTextColor']],[1,'']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showAvatar',[[7],[3,'isShowAvatar']]],[[8],'avatar',[[7],[3,'avatar']]]],[[8],'nickNameStringArr',[[7],[3,'nickNameStringArr']]]],[[8],'celebrityUrl',[[7],[3,'celebrityUrl']]]],[[8],'message',[[7],[3,'message']]]],[[8],'nickNameStyle',[[7],[3,'nickNameStyle']]]],[[8],'detailTextColor',[[7],[3,'detailTextColor']]]],[[8],'themeType',[[7],[3,'themeType']]]],[[8],'skinTheme',[[7],[3,'skinTheme']]]])
Z([3,'sender-info'])
Z([[2,'!'],[[7],[3,'isCouponInfoLoading']]])
Z([3,'coupon-info scroll-view-stats'])
Z([3,'b_movie_xgzcaikh_mv'])
Z([[9],[[8],'movie_id',[[2,'||'],[[6],[[7],[3,'movie']],[3,'movieId']],[[6],[[7],[3,'movie']],[3,'id']]]],[[8],'custom',[[8],'activity_id',[[7],[3,'activityCode']]]]])
Z([[7],[3,'isSuccess']])
Z(z[18])
Z([[9],[[9],[[8],'isShowCoupon',[[7],[3,'isSuccess']]],[[8],'movie',[[7],[3,'movie']]]],[[8],'reportStatus',[[7],[3,'reportStatus']]]])
Z([3,'movie-info'])
Z(z[18])
Z([3,'onTapNavi'])
Z([3,'btn buy-coupon'])
Z([a,[3,'/pages/cinemasub/movie?movieId\x3d'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'movieId']],[[6],[[7],[3,'movie']],[3,'id']]]])
Z([3,'b_movie_g4tstz3t_mc'])
Z([[9],[[8],'custom',[[8],'movie_id',[[2,'||'],[[6],[[7],[3,'movie']],[3,'movieId']],[[6],[[7],[3,'movie']],[3,'id']]]]],[[8],'status',[[7],[3,'reportStatus']]]])
Z([[7],[3,'isShowTimeLimitBtn']])
Z([[2,'==='],[[6],[[7],[3,'useAreaSetting']],[3,'type']],[[6],[[7],[3,'USE_AREA_TYPES']],[3,'CITIES']]])
Z([[2,'==='],[[6],[[7],[3,'useAreaSetting']],[3,'type']],[[6],[[7],[3,'USE_AREA_TYPES']],[3,'CINEMAS']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_40=true;
var x=['./pages/xuanfa/coupon/index.wxml','../component/sender-info/_index.wxml','../component/movie-info/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_40_1()
var bIU=e_[x[0]].i
_ai(bIU,x[1],e_,x[0],1,1)
_ai(bIU,x[2],e_,x[0],1,53)
var xKU=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,xKU)
var oJU=_v()
_(r,oJU)
if(_oz(z,4,e,s,gg)){oJU.wxVkey=1
var oLU=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var fMU=e_[x[0]].j
var cNU=_v()
_(oLU,cNU)
if(_oz(z,7,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(oLU,hOU)
if(_oz(z,8,e,s,gg)){hOU.wxVkey=1
var lSU=_mz(z,'receive-list',['activityCode',9,'bgColor',1,'textColor',2],[],e,s,gg)
_(hOU,lSU)
}
var aTU=_v()
_(oLU,aTU)
var tUU=_oz(z,13,e,s,gg)
var eVU=_gd(x[0],tUU,e_,d_)
if(eVU){
var bWU=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
aTU.wxXCkey=3
eVU(bWU,bWU,aTU,gg)
gg.f=cur_globalf
}
else _w(tUU,x[0],1,788)
var oPU=_v()
_(oLU,oPU)
if(_oz(z,14,e,s,gg)){oPU.wxVkey=1
var oXU=_mz(z,'view',['class',15,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var xYU=_v()
_(oXU,xYU)
if(_oz(z,18,e,s,gg)){xYU.wxVkey=1
}
var oZU=_v()
_(oXU,oZU)
if(_oz(z,19,e,s,gg)){oZU.wxVkey=1
}
var c2U=_v()
_(oXU,c2U)
var h3U=_oz(z,21,e,s,gg)
var o4U=_gd(x[0],h3U,e_,d_)
if(o4U){
var c5U=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
c2U.wxXCkey=3
o4U(c5U,c5U,c2U,gg)
gg.f=cur_globalf
}
else _w(h3U,x[0],1,2044)
var f1U=_v()
_(oXU,f1U)
if(_oz(z,22,e,s,gg)){f1U.wxVkey=1
var o6U=_mz(z,'view',['catchtap',23,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,28,e,s,gg)){l7U.wxVkey=1
}
l7U.wxXCkey=1
_(f1U,o6U)
}
xYU.wxXCkey=1
oZU.wxXCkey=1
f1U.wxXCkey=1
_(oPU,oXU)
}
var cQU=_v()
_(oLU,cQU)
if(_oz(z,29,e,s,gg)){cQU.wxVkey=1
}
var oRU=_v()
_(oLU,oRU)
if(_oz(z,30,e,s,gg)){oRU.wxVkey=1
}
_ic(x[3],e_,x[0],e,s,oLU,gg);
cNU.wxXCkey=1
hOU.wxXCkey=1
hOU.wxXCkey=3
oPU.wxXCkey=1
cQU.wxXCkey=1
oRU.wxXCkey=1
fMU.pop()
_(oJU,oLU)
}
oJU.wxXCkey=1
oJU.wxXCkey=3
bIU.pop()
bIU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/coupon/index.wxml'] = [$gwx42_XC_40, './pages/xuanfa/coupon/index.wxml'];else __wxAppCode__['pages/xuanfa/coupon/index.wxml'] = $gwx42_XC_40( './pages/xuanfa/coupon/index.wxml' );
	;__wxRoute = "pages/xuanfa/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/coupon/index.js";define("pages/xuanfa/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function o(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function o(n,i){try{var a=t[n](i),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}var n=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],o=!0,n=!1,i=void 0;try{for(var a,s=e[Symbol.iterator]();!(o=(a=s.next()).done)&&(r.push(a.value),!t||r.length!==t);o=!0);}catch(e){n=!0,i=e}finally{try{!o&&s.return&&s.return()}finally{if(n)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../constant/_coupon"),a=t(require("../../../scripts/date2")),s=t(require("../../../scripts/md5")),u=e(require("../../../scripts/utils")),c=e(require("../_shared")),d=require("../_cloud-cinema"),l=require("../constant/_index"),p=require("../../../scripts/shorturl"),v=getApp();v.MoviePage({val_cid:"c_movie_yd9wenq3",data:{catImg:v.img(i.CAT_IMG,{w:500,c:0}),successTag:v.img(i.SUCCESS_TAG,120,104),arrowImg:v.img(i.ARROW_IMG),movieBg:v.img(i.MOVIE_BG,630,300),ARROW_RIGHT_RED:i.ARROW_RIGHT_RED,BONUS_STATUS_RESULT:i.BONUS_STATUS_RESULT,BONUS_STATUS_TIP:i.BONUS_STATUS_TIP,REPORT_STATUS:i.REPORT_STATUS,exception:{type:0},isSenderInfoLoading:!0,isCouponInfoLoading:!0,backgroundColor:i.DEFAULT_BG_COLOR,senderInfo:{nickName:"神秘好友",avatar:v.img(i.DEFAULT_AVATAR,{w:110,h:110,e:1,c:1})},USE_AREA_TYPES:i.USE_AREA_TYPES,USE_AREA_TYPE_DESC:i.USE_AREA_TYPE_DESC,nickNameStyle:i.NICKNAME_DEFAULT_STYLE,message:"免费送您一个观影红包，快去领取看电影吧！",COMMON_BG:i.COMMON_BG,themeType:i.themeType},onLoad:function(e){var t=this;return o(regeneratorRuntime.mark((function r(){var o,n,i;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.c){r.next=11;break}return r.next=3,(0,p.dbShort2long)(e.c);case 3:if(o=r.sent,!(n=o.longurl?u.parseQuery(o.longurl):"")||!n.redirect){r.next=10;break}return i=decodeURIComponent(n.redirect),r.abrupt("return",v.goto({url:i}));case 10:Object.assign(e,n);case 11:t.opts=e,t.options.activity_id=e.activityCode,t.setData({exception:{type:0},activityCode:e.activityCode}),t.initPage();case 15:case"end":return r.stop()}}),r,t)})))()},initPage:function(){var e=this;v.checkLogin({success:function(){e.opts.activityCode?e.drawCoupon():(e.getCoupon(),e.getMaterialInfo())},fail:function(){e.setData({exception:{type:2}})}})},drawCoupon:function(){var e=this,t=(this.opts||{}).activityCode,r=v.$user||{},p=r.token,m=void 0===p?"":p,g=r.openId,S=void 0===g?"":g,f=(v||{}).$location,h=(void 0===f?{}:f)||{},y=h.city,T=void 0===y?{}:y,_=h.latitude,U=h.longitude;v.riskWrapper((function(r){var p=n(r,3),g=(p[0],p[1]),f=p[2],h=parseInt(Date.now()/1e3),y={time_stamp:h,version:v.version,appletsFingerprint:JSON.stringify(f),deviceInfoByQQ:JSON.stringify(g),activityCode:t,sign:(0,s.default)(u.stringConcat(JSON.stringify(g),S,m,h,t))};T.id&&(y.cityId=T.id),(_||U)&&(y.location=JSON.stringify({longitude:U,latitude:_})),e.loading(!0),v.request().post("/api/envelope/receive.json").host("promotion").header({token:m,uuid:v.$uuid,openId:S,clientType:9}).send(y).end().then(function(){var r=o(regeneratorRuntime.mark((function r(o){var n,s,p,m,g,S,f,h,y,T,_,U,A,I,b,C,E,k,w,R,x,O,D,N,L,M,B,q,P,j,W,G,F,V,$,Y,H,J,K,Q,z,X,Z,ee,te,re,oe,ne,ie,ae,se;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.loading(!1),n=o.body||{},s=n.success,p=n.code,m=n.data,!s||!m){r.next=41;break}if(S=(g=m||{}).bonusValue,f=g.themeInfo,h=void 0===f?{}:f,y=g.bonusStatus,T=void 0===y?5:y,_=g.movie,U=void 0===_?{}:_,A=g.backgroundColor,I=g.orderMaterialInfo,b=void 0===I?{}:I,C=g.useAreaSetting,E=void 0===C?{}:C,k=g.bonusStatusDesc,w=g.bonusStatusSubDesc,R=g.marqueeShowStatus,x=g.receivePageConfig,O=void 0===x?{}:x,D=g.dimTypeDesc,N=g.receiveType,L=O.backgroundImageUrl,M=O.showNicknameColor,B=O.detailTextColor,q=O.marqueeBackgroundColor,P=O.marqueeTextColor,j=e.data.nickNameStyle,M&&(j=/gradient/.test(M)?"background-image: "+M+"; -webkit-background-clip: text; -webkit-text-fill-color: transparent;":"color: "+M),!U){r.next=12;break}if(U.imageUrl&&(U.imageUrl=v.img(U.imageUrl,{w:160,h:228,l:0})),!U.movieId){r.next=12;break}return r.next=12,(0,d.fetchPreviewVideo)(U.movieId).then((function(e){e&&e.img&&(U.trailerPoster=v.img(e.img,{w:420,h:228,l:0}))})).catch((function(t){e.reportError(t)}));case 12:for(G=(W=h||{}).couponUseStartTime,F=void 0===G?"":G,V=W.couponUseEndTime,$=void 0===V?"":V,H=(Y=b||{}).isShowAvatar,J=Y.avatar,K=Y.nickName,Q=void 0===K?i.DEFAULT_NICKNAME:K,z=Y.celebrityUrl,X=Y.skinTheme,Z=T===i.BONUS_STATUS.SUCCESS||T===i.BONUS_STATUS.HAS_DRAW,T===i.BONUS_STATUS.SUCCESS&&e.stats("b_movie_xgzcaikh_mc",{movie_id:U.movieId,custom:{activity_id:t}}),ee=[],te=!0,re=!1,oe=void 0,r.prev=20,ne=c.formatByByte(Q,28)[Symbol.iterator]();!(te=(ie=ne.next()).done);te=!0)ae=ie.value,ee.push({content:ae,isText:u.getStringByteLength(ae)<=2});r.next=28;break;case 24:r.prev=24,r.t0=r.catch(20),re=!0,oe=r.t0;case 28:r.prev=28,r.prev=29,!te&&ne.return&&ne.return();case 31:if(r.prev=31,!re){r.next=34;break}throw oe;case 34:return r.finish(31);case 35:return r.finish(28);case 36:se=!1,N===l.orderReceiveType.timeLimit&&(se=!0),e.setData({themeInfo:h,bonusValue:S,movie:U,bonusStatus:T,bonusStatusDesc:k,bonusStatusSubDesc:w,reportStatus:i.REPORT_STATUS.DIRECT[T],isShowAvatar:H,nickNameStringArr:ee,avatar:v.img(J,{w:96,h:96,l:0}),celebrityUrl:v.img(z,{w:96,h:96,l:0}),backgroundColor:L?null:A||i.DEFAULT_BG_COLOR,couponUseStartTime:(0,a.default)(F).toString("yyyy-MM-dd"),couponUseEndTime:(0,a.default)($).toString("yyyy-MM-dd"),isSuccess:Z,useAreaSetting:E,marqueeShowStatus:R,backgroundImageUrl:L,marqueeBackgroundColor:q,marqueeTextColor:P,detailTextColor:B,nickNameStyle:j,dimTypeDesc:D,skinTheme:X,isShowTimeLimitBtn:se},(function(){e.viewReport()})),r.next=42;break;case 41:13000002===p?(v.logout(),e.reportError({message:"云包场直接领取 登录已过期",res:o,opts:e.opts})):e.reportError({message:"云包场直接领取 receive.json 券信息为空",res:o,opts:e.opts});case 42:e.setData({isSenderInfoLoading:!1,isCouponInfoLoading:!1});case 43:case"end":return r.stop()}}),r,e,[[20,24,28,36],[29,,31,35]])})));return function(e){return r.apply(this,arguments)}}()).catch((function(t){e.loading(!1),e.toast("网络请求出错，请稍后重试"),e.setInitStatus(t),e.reportError({message:"云包场直接领取 receive.json 接口异常",err:t,opts:e.opts}),e.setData({isSenderInfoLoading:!1,isCouponInfoLoading:!1})}))}))},getCoupon:function(){var e=this,t=this.opts||{},o=t.bonusId,n=void 0===o?"":o,s=t.bonusCode,u=void 0===s?"":s,c=(v.$user||{}).token,d=void 0===c?"":c,l=v.$user.wxUserInfo.userInfo||{},p=l.nickName,m=void 0===p?"":p,g=l.avatarUrl,S=void 0===g?"":g;v.getFingerprint().then((function(t){e.loading(!0),v.request().post("/market/share/bonus/draw.json").host("api").header({token:d,uuid:v.$uuid,clientType:9,version:v.version,fingerprint:t,"User-Agent":"wxapp"}).send({bonusId:n,bonusCode:u,nickName:m,avatarUrl:S,channelId:v.channelId}).ta().end().then((function(t){if(e.loading(!1),t&&t.body&&t.body.data){var o=t.body.data||{},n=o.bonusValue,s=o.themeInfo,u=void 0===s?{}:s,c=o.bounsStatus,d=void 0===c?5:c,l=o.couponCellList,p=void 0===l?[{}]:l,m=o.bonusUseChannel,g=u.couponUseStartTime,S=u.couponUseEndTime,f=p[0].couponList,h=(void 0===f?[{}]:f)[0].movieInfo,y=void 0===h?[{}]:h;(y=y&&y.length?y[0]:{}).imgUrl=v.img(y.imgUrl);var T=y.details,_=void 0===T?[]:T,U=d===i.BONUS_STATUS.SUCCESS||d===i.BONUS_STATUS.HAS_DRAW;e.setData({themeInfo:u,bonusValue:n,movie:y,bonusStatus:d,reportStatus:i.REPORT_STATUS.DIRECT[bonusStatus],movieDetails:[_[0]].concat(r(_.slice(2,4).reverse())),couponUseStartTime:(0,a.default)(g).toString("yyyy-MM-dd"),couponUseEndTime:(0,a.default)(S).toString("yyyy-MM-dd"),isSuccess:U,isCouponInfoLoading:!1,bonusUseChannel:m})}else e.reportError({message:"云包场直接领取 draw.json 券信息为空",res:t,opts:e.opts})})).catch((function(t){e.loading(!1),e.toast("网络请求出错，请稍后重试"),e.setInitStatus(t),e.reportError({message:"云包场直接领取 draw.json 接口异常",err:t,opts:e.opts})}))}))},getMaterialInfo:function(){var e=this,t=this.opts||{},r=t.orderMaterialId,o=t.movieId,n=(v.$user||{}).token,a=void 0===n?"":n;v.request().get("/api/springfestival/order/materialInfo.json").host("promotion").query({orderMaterialId:r,movieId:o}).header({"content-type":"application/x-www-form-urlencoded",token:a}).end().then((function(t){if(t&&t.body&&t.body.data){var r=e.data.movieInfo,o=void 0===r?{}:r,n=t.body.data,a=n.showAvatar,s=n.userInfo,c=n.backgroundColor,d=n.helpUserNickname,l=void 0===d?i.DEFAULT_NICKNAME:d,p=n.isWantSee;o.isWantSee=p;var m=[],g=!0,S=!1,f=void 0;try{for(var h,y=l[Symbol.iterator]();!(g=(h=y.next()).done);g=!0){var T=h.value;m.push({content:T,isText:u.getStringByteLength(T)<=2})}}catch(e){S=!0,f=e}finally{try{!g&&y.return&&y.return()}finally{if(S)throw f}}e.setData({movie:o,isShowAvatar:a,isSenderInfoLoading:!1,nickNameStringArr:m,backgroundColor:c||i.DEFAULT_BG_COLOR,avatar:v.img(s&&s.avatar||helpUserAvatar||i.DEFAULT_AVATAR,{w:96,h:96,l:0})})}else e.reportError({message:"云包场直接领取 materialInfo.json 接口失败",res:t,opts:e.opts})})).catch((function(t){e.reportError({message:"云包场直接领取 materialInfo.json 接口异常",err:t,opts:e.opts})}))},toggleWish:function(){var e=this;return o(regeneratorRuntime.mark((function t(){var r,o,n,i,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.movie,o=r.isWantSee,n=r.movieId,i=r.id,a=o?"delete":"post",t.next=5,c.toggleWish(a,n||i).catch((function(t){e.toast("系统繁忙, 请稍后重试～"),e.reportError(t)}));case 5:t.sent&&(s=o?"已取消想看":"已标记想看",r.isWantSee=!o,e.setData({movie:r}),e.toast(s));case 7:case"end":return t.stop()}}),t,e)})))()},setInitStatus:function(e){e&&this.setData({exception:{type:2}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/coupon/index.js'});require("pages/xuanfa/coupon/index.js");$gwx42_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_41 || [];
function gz$gwx42_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancelEdit'])
Z([3,'invitation'])
Z([a,[3,'background: '],[[6],[[7],[3,'posterInfo']],[3,'backgroundColor']]])
Z([[7],[3,'isEdit']])
Z([3,'cancelPoster'])
Z([3,'selectedPoster'])
Z([[7],[3,'isShowPoster']])
Z([[7],[3,'posterList']])
Z([[7],[3,'posterInfo']])
Z([[2,'!'],[[7],[3,'isEdit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_41=true;
var x=['./pages/xuanfa/spring-festival/edit-poster.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_41_1()
var t9U=e_[x[0]].j
var e0U=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,3,e,s,gg)){bAV.wxVkey=1
}
var xCV=_mz(z,'selected-poster',['bind:closeDialog',4,'bind:selectedItem',1,'isShow',2,'posters',3,'selectedPoster',4],[],e,s,gg)
_(e0U,xCV)
var oBV=_v()
_(e0U,oBV)
if(_oz(z,9,e,s,gg)){oBV.wxVkey=1
}
bAV.wxXCkey=1
oBV.wxXCkey=1
_(r,e0U)
_ic(x[1],e_,x[0],e,s,r,gg);
t9U.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/edit-poster.wxml'] = [$gwx42_XC_41, './pages/xuanfa/spring-festival/edit-poster.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/edit-poster.wxml'] = $gwx42_XC_41( './pages/xuanfa/spring-festival/edit-poster.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/edit-poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/edit-poster.js";define("pages/xuanfa/spring-festival/edit-poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function i(n,a){try{var o=e[n](a),s=o.value}catch(t){return void r(t)}if(!o.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},r=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],i=!0,n=!1,a=void 0;try{for(var o,s=t[Symbol.iterator]();!(i=(o=s.next()).done)&&(r.push(o.value),!e||r.length!==e);i=!0);}catch(t){n=!0,a=t}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../_cloud-cinema"),n=require("../constant/_image"),a=require("../constant/_index"),o=require("../../../scripts/utils"),s=getApp();s.MoviePage({val_cid:"c_movie_nr0hhs13",data:{editPosterTitle:n.editPosterTitle,downArrowRed:n.downArrowRed,isLongMovieName:!1,isEdit:!1,isShowAvatar:!0,isShowSeatNum:!1,isShowPoster:!1,initPosterUrl:"",posterInfo:{},nickName:"",avatarUrl:"",posterList:[],isFirstTime:!0},onLoad:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.options=e,t.next=3,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(t){r.reportError(t)}));case 3:r._uploadImage=t.sent,r.getOpenerEventChannel().on("initPosterUrl",(function(t){r.setData({initPosterUrl:t.initPosterUrl})})),r.setKeyboardHeight=(0,o.debounce)(r.setKeyboardHeight.bind(r),200),r.listenKeyboardHeight(),r.fetchData();case 9:case"end":return t.stop()}}),t,r)})))()},fetchData:function(){var t=this,e=this.options,o=e.movieId,c=e.seatAmount,u=e.orderId,h=e.isFirstTime;Promise.all([(0,i.getUserInfo)(a.subType.spring_festival,u),(0,i.getInvitationInfo)(o,a.subType.spring_festival),(0,i.postersByMovieId)(o)]).then((function(e){var i=r(e,3),a=i[0],o=void 0===a?{}:a,u=i[1],f=void 0===u?{}:u,d=i[2],l=void 0===d?[]:d,v=o.nickName,g=o.avatar,m=o.showAvatar,p=o.showCount,w=o.posterUrl,b=!1;f.movieName&&f.movieName.length>10&&(f.movieName=f.movieName.slice(0,10)+"...",b=!0);var y=t.data.initPosterUrl,I=y||f.imageUrl,S={imageId:0,imageUrl:I,posterBig:s.img(I,{w:335,h:435,c:0}),posterSmall:s.img(I,{w:130,h:183,c:0}),backgroundColor:f.backgroundColor,index:0},U=l.map((function(t,e){return t.posterBig=s.img(t.imageUrl,{w:335,h:435,c:0}),t.posterSmall=s.img(t.imageUrl,{w:130,h:183,c:0}),t.index=e,(w||y)===t.imageUrl&&(S=t),t})),E=s.img(g,{w:120,h:120})||n.defaultAvatarUrl;t.setData({invitationInfo:f,posterInfo:S,nickName:v,avatarUrl:E,isLongMovieName:b,seatAmount:c,isShowAvatar:m,isShowSeatNum:"first"!==h&&p,posterList:U})})).catch((function(e){t.reportError(e)}))},listenKeyboardHeight:function(){var t=this;wx.onKeyboardHeightChange((function(e){t.setKeyboardHeight(e.height)}))},setKeyboardHeight:function(t){0===t?this.setData({isEdit:!1}):this.setData({isEdit:!0})},showEdit:function(){var t=this.data.isEdit;this.setData({isEdit:!t})},cancelEdit:function(){this.setData({isEdit:!1})},showPoster:function(){this.setData({isShowPoster:!0,isEdit:!1})},cancelPoster:function(){this.setData({isShowPoster:!1})},selectedPoster:function(r){var n=this;return t(regeneratorRuntime.mark((function t(){var a,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.detail.item,o=n.data.posterInfo,!a.backgroundColor){t.next=5;break}return n.setData({posterInfo:a}),t.abrupt("return");case 5:return t.next=7,(0,i.bgColorByPoster)(a.imageUrl).catch((function(t){return n.reportError(t)}));case 7:s=t.sent,n.setData({posterInfo:e({},a,{backgroundColor:s||o.backgroundColor})});case 9:case"end":return t.stop()}}),t,n)})))()},uploadImage:function(){var t=this;s.wx2promiseify(wx.chooseImage,{count:1}).then((function(e){var r=e.tempFilePaths;r&&1===r.length&&(t.loadingWithTitle({isLoading:!0,title:"图片上传中",duration:3e4}),t._uploadImage(r[0]).then((function(e){if(!e)throw new Error("图片上传失败");t.loadingWithTitle({isLoading:!1}),t.setData({avatarUrl:s.img(e,{w:120,h:120})})})).catch((function(e){t.reportError(e)})))}))},byteLength:function(t){var e=0;if(t.length<=0)return e;for(var r=0;r<t.length;r++)e+=t.charCodeAt(r)>255?2:1;return e},inputChange:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var n,a,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.detail.value,!(r.byteLength(n)>16)){t.next=7;break}return r.toast("昵称不超过8个字"),r.setData({isEdit:!0}),t.abrupt("return");case 7:return t.next=9,(0,i.wordsScreen)(n).catch();case 9:if(t.t0=t.sent,t.t0){t.next=12;break}t.t0={};case 12:if(a=t.t0,s=(o=a||{}).success,c=o.errMsg,s){t.next=18;break}return r.toast(c||"昵称含有敏感词，请重新填写"),r.setData({isEdit:!0}),t.abrupt("return");case 18:r.setData({nickName:n});case 19:case"end":return t.stop()}}),t,r)})))()},confirm:function(){var t=this,e=this.data,r=e.isShowAvatar,n=e.nickName,o=e.avatarUrl,s=e.isShowSeatNum,c=e.posterInfo,u=e.isEdit,h=e.isShowPoster,f=this.options,d=f.movieId,l=f.orderId;if(u)this.setData({isEdit:!1});else if(h)this.setData({isShowPoster:!1});else{var v={movieId:d,avatar:o,showAvatar:r,nickName:n,showCount:s,orderId:l,posterUrl:c.imageUrl,activitySubType:a.subType.spring_festival};(0,i.saveShareInfo)(v).then((function(e){t.getOpenerEventChannel().emit("updateUserInfo",{nickName:n,avatar:o,isShowAvatar:r,isShowSeatNum:s,posterUrl:c.imageUrl}),wx.navigateBack()})).catch((function(e){t.reportError(e),t.toast("网络请求出错，请稍后重试")}))}},onUnLoad:function(){wx.offKeyboardHeightChange((function(){}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/edit-poster.js'});require("pages/xuanfa/spring-festival/edit-poster.js");$gwx42_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_42 || [];
function gz$gwx42_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'backImageStyle']])
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationText']])
Z([[7],[3,'navigationTextStyle']])
Z([3,'onRefreshData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[7])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'spring-festival-index'])
Z([[7],[3,'pageBg']])
Z([[6],[[7],[3,'movie']],[3,'movieId']])
Z([[2,'!'],[[7],[3,'isHideMovieSelect']]])
Z([[7],[3,'dealList']])
Z([3,'index'])
Z([3,'switchTab'])
Z([a,[3,'deal-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'dealIndex']]],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isPlaceholder']],[1,'placeholder'],[1,'']],[3,' '],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'item']],[3,'promotionPrice']],[[6],[[7],[3,'item']],[3,'price']]],[1,'promotion'],[1,'']]])
Z([3,'dealIndex'])
Z([[7],[3,'index']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'promotionPrice']],[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'gotoEditPoster'])
Z([3,'config-item'])
Z([[6],[[7],[3,'userInfo']],[3,'nickName']])
Z([[7],[3,'instructions']])
Z([3,''])
Z([[7],[3,'isShowMaterial']])
Z([[2,'!='],[[6],[[7],[3,'pricePackage']],[3,'allNeedPay']],[[6],[[7],[3,'pricePackage']],[3,'totalOriginSellPrice']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_42=true;
var x=['./pages/xuanfa/spring-festival/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_42_1()
var fEV=e_[x[0]].j
var hGV=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'customStyle',1,'id',1,'navigationText',2,'navigationTextStyle',3],[],e,s,gg)
_(r,hGV)
var oHV=_mz(z,'exception',['bindrefresh',5,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,oHV)
var cFV=_v()
_(r,cFV)
if(_oz(z,9,e,s,gg)){cFV.wxVkey=1
var cIV=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,12,e,s,gg)){oJV.wxVkey=1
var tMV=_v()
_(oJV,tMV)
if(_oz(z,13,e,s,gg)){tMV.wxVkey=1
}
tMV.wxXCkey=1
}
var eNV=_v()
_(cIV,eNV)
var bOV=function(xQV,oPV,oRV,gg){
var cTV=_mz(z,'view',['bind:tap',16,'class',1,'data-area',2,'data-id',3],[],xQV,oPV,gg)
var hUV=_v()
_(cTV,hUV)
if(_oz(z,20,xQV,oPV,gg)){hUV.wxVkey=1
}
hUV.wxXCkey=1
_(oRV,cTV)
return oRV
}
eNV.wxXCkey=2
_2z(z,14,bOV,e,s,gg,eNV,'item','index','index')
var oVV=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var cWV=_v()
_(oVV,cWV)
if(_oz(z,23,e,s,gg)){cWV.wxVkey=1
}
cWV.wxXCkey=1
_(cIV,oVV)
var oXV=_mz(z,'instructions',['instructions',24,'instructionsStyle',1],[],e,s,gg)
_(cIV,oXV)
var lKV=_v()
_(cIV,lKV)
if(_oz(z,26,e,s,gg)){lKV.wxVkey=1
}
var aLV=_v()
_(cIV,aLV)
if(_oz(z,27,e,s,gg)){aLV.wxVkey=1
}
oJV.wxXCkey=1
lKV.wxXCkey=1
aLV.wxXCkey=1
_(cFV,cIV)
}
_ic(x[1],e_,x[0],e,s,r,gg);
cFV.wxXCkey=1
cFV.wxXCkey=3
fEV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/index.wxml'] = [$gwx42_XC_42, './pages/xuanfa/spring-festival/index.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/index.wxml'] = $gwx42_XC_42( './pages/xuanfa/spring-festival/index.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/index.js";define("pages/xuanfa/spring-festival/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(i,n){try{var o=t[i](n),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}var t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],a=!0,i=!1,n=void 0;try{for(var o,s=e[Symbol.iterator]();!(a=(o=s.next()).done)&&(r.push(o.value),!t||r.length!==t);a=!0);}catch(e){i=!0,n=e}finally{try{!a&&s.return&&s.return()}finally{if(i)throw n}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},a=require("../_cloud-cinema"),i=require("../constant/_image"),n=require("../constant/_index"),o=require("../../../scripts/utils"),s=getApp();s.MoviePage({val_cid:"c_movie_aixhe1rs",data:{orderEntranceIcon:i.orderEntranceIcon,rightArrowDark:i.rightArrowDark,defaultAvatarUrl:i.defaultAvatarUrl,backImageStyle:"border-color: #000;",customStyle:"background-color: #fff;",loading:!0,movie:{},dealIndex:1,scaleIndex:-1,scaleList:[],dealList:[],instructions:[],userInfo:{},material:{},isShowMaterial:!1,sponsorPrice:0,exception:{type:0},rightArrowGrey:i.rightArrowGrey,activityDesc:"开启社交新方式，送长辈、送晚辈、送朋友、送恋人",activityDescStyle:"",navigationText:"买观影券送亲友",navigationTextStyle:"color: #222;"},onLoad:function(t){var r=this;return e(regeneratorRuntime.mark((function a(){var i;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r.opts=t,i=s.$systemInfo.SDKVersion,r.materialId=t.materialId,r.setData({isHideMovieSelect:"true"===t.isHideMovieSelect}),(0,o.compareVersion)(i,"2.7.3")<0&&r.toast("当前微信版本过低，影响云包场体验效果，请升级微信。",1e4),s.checkLogin(e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.getPageSkinConfig(),e.next=3,r.movie();case 3:r.getBasicInfo();case 4:case"end":return e.stop()}}),e,r)}))));case 6:case"end":return a.stop()}}),a,r)})))()},movie:function(){var e=this,t=this.opts.movieId;return this.movieId=t,(0,a.getDefaultMovie)(t).then((function(t){var r=t.imageUrl,a=t.director,i=t.stars,n=t.movieId;r&&(t.imageUrlSmall=s.img(r,128,180));var o=i?i.replaceAll(",","、"):"";t.celebrities=a&&o?a+" / "+o:""+(a||"")+(o||""),e.setData({movie:t,posterUrl:""}),e.movieId=n})).catch((function(t){e.reportError({message:"云包场 - movieDetail 获取失败",err:t})}))},getPageSkinConfig:function(){var e=this;(0,a.sendFriendFormBackground)().then((function(t){var a=t.headerImage,i=t.headerImage2,n=t.backgroundImage,o=t.fontColor,s={activityDesc:t.text,activityDescStyle:"background-color: "+n.trim()+"; color: "+o};i&&(s.pageBg="background: url("+i+") no-repeat top; background-size: 750rpx 518rpx; background-position: 0 0"),a&&(s=r({},s,{customStyle:"background:url("+a+") no-repeat bottom;background-size: cover;",navigationText:"",backImageStyle:""})),e.setData(s)})).catch((function(t){e.reportError({message:"云包场 - 获取背景主题失败",err:t})}))},getBasicInfo:function(){var e=this,r=this.opts.poiId;this.setData({loading:!0}),wx.showLoading({title:"正在加载",mask:!0}),Promise.all([(0,a.getUserInfo)(n.subType.spring_festival),(0,a.getInstructions)(n.subType.spring_festival),(0,a.getTicketNumberList)(),(0,a.getDealList)(r,this.movieId,6),(0,a.getMaterial)(this.movieId,this.materialId)]).then((function(r){if(r){var a=t(r,5),i=a[0],n=void 0===i?{}:i,o=a[1],s=void 0===o?[]:o,c=a[2],u=void 0===c?{}:c,l=a[3],d=void 0===l?[]:l,m=a[4],v=void 0===m?{}:m,g=u.list;g&&g.length%3==2&&g.push({isPlaceholder:!0}),d&&d.length%3==2&&d.push({isPlaceholder:!0});var f=e.data.dealIndex;(!d||d.length<=1)&&(f=0);var p=d[f]||{},h=-1;g=g.map((function(e,t){var r=e.ticketNumber>p.stock;return 0!==t||r||(h=t),3!==e.ticketNumber||r||(h=t),e.disable=r,e})),e.setInitStatus(),e.setData({userInfo:n,instructions:s,scaleList:u.list,dealList:d,scaleIndex:h,dealIndex:f,material:v,loading:!1},(function(){e.preOrder()})),wx.hideLoading()}})).catch((function(t){e.setData({loading:!1}),wx.hideLoading(),e.setInitStatus(t),e.reportError(t)}))},preOrder:function(){var e=this.data,t=e.dealIndex,r=e.scaleIndex,i=e.dealList,n=e.scaleList,o=e.material,s=void 0===o?{}:o,c=i[t]||{},u=c.dealId,l=c.promotionId,d=c.price,m=c.category,v=(n[r]||{}).ticketNumber,g=this;(0,a.preOrder)(u,v,l,m,d,this.movieId).then((function(e){if(e){var t=e.allReducePay,r=Number(void 0===t?0:t)>0&&s&&s.id;e.allNeedPay=Number(e.allNeedPay).toFixed(2),e.totalOriginSellPrice=Number(e.totalOriginSellPrice).toFixed(2),g.setData({pricePackage:e,isShowMaterial:r})}})).catch((function(e){g.reportError({message:"云包场 - preOrder 失败",err:e})}))},gotoPay:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,i,o,s,c,u,l,d,m,v,g,f,p,h,I,x,y,b;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,i=r.dealList,o=r.dealIndex,s=r.scaleList,c=r.scaleIndex,u=r.movie,r.selectedOptions,l=r.userInfo,d=r.isShowAvatar,m=r.isShowSeatNum,v=r.posterUrl,r.selectedCities,r.selectedCinemas,g=l.nickName,f=l.avatar,p=i[o].dealId,h=s[c],I=h.ticketNumber,x=h.bigImageUrl,u.movieId){e.next=7;break}return t.toast("请选择包场影片"),e.abrupt("return");case 7:if(p&&I){e.next=10;break}return t.toast("请选择包场套餐"),e.abrupt("return");case 10:y=v||u.imageUrl,b={movieId:u.movieId,nickname:g,avatarUrl:f,showAvatar:d,showCount:m,posterUrl:y,materialId:t.materialId,activitySubType:n.subType.spring_festival,ticketNumberImageUrl:x},(0,a.orderCheck)(b).then((function(e){var r=e||{},a=r.success,i=r.data,o=r.errMsg;if(!a)return t.toast(o||"网络异常，请稍后重试"),void t.reportError({message:"云包场 - orderCheck 失败",res:e});var s={cloudCinemaDealTitle:"《"+u.name+"》观影券",helpUserRelationMaterialId:i.helpUserRelationMaterialId,needAck:0,limitType:1,limitContent:"",seatAmount:I,cloudCinemaType:n.subType.spring_festival},c="/pages/goods/buy?dealId="+p+"&movieId="+u.movieId+"&movieName="+u.name;t.gotoGoodsBuy(c,s)})).catch((function(e){t.reportError({message:"云包场 - orderCheck 失败",err:e})}));case 13:case"end":return e.stop()}}),e,t)})))()},switchTab:function(e){var t=this,r=e.currentTarget.dataset,a=r.area,i=r.id,n=r.item,o=this.data,s=o.dealList,c=o.scaleList,u=o.scaleIndex;if("dealIndex"===a){var l=s[i],d=-1,m=c.map((function(e,t){var r=e.ticketNumber>l.stock;return!r&&t<=u&&(d=t),e.disable=r,e}));this.setData({dealIndex:i,scaleIndex:d,scaleList:m},(function(){t.preOrder()}))}else{if(n.disable)return void this.toast("库存不足，请重新选择数量！");this.setData({scaleIndex:i},(function(){t.preOrder()}))}},gotoEditPoster:function(){var e=this.data,t=e.movie,a=e.scaleList,i=e.scaleIndex,n=e.posterUrl,o=e.userInfo,s=a[i].ticketNumber,c=this;wx.navigateTo({url:"/pages/xuanfa/spring-festival/edit-poster?movieId="+t.movieId+"&seatAmount="+s,events:{updateUserInfo:function(e){c.setData({userInfo:r({},o,{nickName:e.nickName,avatar:e.avatar}),posterUrl:e.posterUrl})}},success:function(e){e.eventChannel.emit("initPosterUrl",{initPosterUrl:n})}})},gotoOrderList:function(){s.goto("/pages/xuanfa/spring-festival/order-list?pageType="+n.subType.spring_festival+"&movieId="+this.movieId)},gotoGoodsBuy:function(e,t){wx.navigateTo({url:e,success:function(e){e.eventChannel.emit("cloudCinemaParams",t)}})},onRefreshData:function(){var t=this;s.checkLogin(e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.movie(),t.getBasicInfo();case 2:case"end":return e.stop()}}),e,t)}))))},setInitStatus:function(e){var t=0;e&&(t=2),this.setData({exception:{type:t}})},gotoMovieList:function(){var r=this.data.movie,i=this;wx.navigateTo({url:"/pages/xuanfa/cloud-cinema/movie-list?selectedId="+r.movieId+"&pageType="+n.subType.spring_festival,events:{updateMovieInfo:function(r){var n=this;return e(regeneratorRuntime.mark((function e(){var o,c,u,l,d,m,v,g,f,p,h;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.nm,c=r.id,u=r.img,l=r.descArr,e.next=3,(0,a.isPreLockBox)(c).catch((function(e){return n.reportError(e)}));case 3:d=e.sent,m=d.isPreSaleLockBoxMovie,v=t(l,3),g=v[0],f=v[1],p=v[2],(0,a.postersByMovieId)(c).catch((function(e){return n.reportError(e)})),h={name:o,imageUrl:u,imageUrlSmall:s.img(u,128,180),category:g,celebrities:f,pubDesc:p,movieId:c,isPreSaleLockBoxMovie:m},i.movieId=c,i.materialId=void 0,i.getBasicInfo(),i.setData({movie:h,posterUrl:""});case 12:case"end":return e.stop()}}),e,n)})))()}}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/index.js'});require("pages/xuanfa/spring-festival/index.js");$gwx42_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_43 || [];
function gz$gwx42_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'customNavigtaion'])
Z([3,'#EB0029'])
Z([3,''])
Z([3,'color: #ffffff'])
Z([3,'page-container'])
Z([3,'order-info-wrapper'])
Z([[7],[3,'isShowInvoiceIcon']])
Z([[6],[[7],[3,'orderDetail']],[3,'useCondition']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'infoList']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'action']])
Z([3,'item-wrapper'])
Z(z[12])
Z([[7],[3,'showServicePerson']])
Z([[2,'&&'],[[7],[3,'tipInfo']],[[6],[[7],[3,'tipInfo']],[3,'tipTitle']]])
Z([[10],[[7],[3,'AdBanner']]])
Z([3,'ad-banner'])
Z([a,[3,'btn-wrapper '],[[2,'?:'],[[7],[3,'showBtn']],[1,''],[1,'noBg']]])
Z([[7],[3,'showPayButton']])
Z([[7],[3,'showShareButton']])
Z([[7],[3,'showConfirmButton']])
Z([[7],[3,'showAgainButton']])
Z([3,'showCinemaDialog'])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'useAreaSetting']],[3,'cinemaList']],[[4],[[5]]]])
Z([[7],[3,'showCinemaDialog']])
Z([3,'showCityDialog'])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'useAreaSetting']],[3,'cityList']],[[4],[[5]]]])
Z([[7],[3,'showCityDialog']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_43=true;
var x=['./pages/xuanfa/spring-festival/order-detail.wxml','/tpl/ad-banner.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_43_1()
var aZV=e_[x[0]].i
var t1V=e_[x[0]].j
_ai(aZV,x[1],e_,x[0],1,1)
var e2V=_mz(z,'custom-navigation',['showBackImage',-1,'id',0,'navBgColor',1,'navigationText',1,'navigationTextStyle',2],[],e,s,gg)
_(r,e2V)
var b3V=_n('view')
_rz(z,b3V,'class',4,e,s,gg)
var o6V=_n('view')
_rz(z,o6V,'class',5,e,s,gg)
var f7V=_v()
_(o6V,f7V)
if(_oz(z,6,e,s,gg)){f7V.wxVkey=1
}
var c8V=_v()
_(o6V,c8V)
if(_oz(z,7,e,s,gg)){c8V.wxVkey=1
}
var h9V=_v()
_(o6V,h9V)
var o0V=function(oBW,cAW,lCW,gg){
var tEW=_mz(z,'view',['bindtap',12,'class',1],[],oBW,cAW,gg)
var eFW=_v()
_(tEW,eFW)
if(_oz(z,14,oBW,cAW,gg)){eFW.wxVkey=1
}
eFW.wxXCkey=1
_(lCW,tEW)
return lCW
}
h9V.wxXCkey=2
_2z(z,10,o0V,e,s,gg,h9V,'item','index','index')
f7V.wxXCkey=1
c8V.wxXCkey=1
_(b3V,o6V)
var o4V=_v()
_(b3V,o4V)
if(_oz(z,15,e,s,gg)){o4V.wxVkey=1
}
var x5V=_v()
_(b3V,x5V)
if(_oz(z,16,e,s,gg)){x5V.wxVkey=1
}
var bGW=_v()
_(b3V,bGW)
var oHW=_oz(z,18,e,s,gg)
var xIW=_gd(x[0],oHW,e_,d_)
if(xIW){
var oJW=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bGW.wxXCkey=3
xIW(oJW,oJW,bGW,gg)
gg.f=cur_globalf
}
else _w(oHW,x[0],1,2717)
var fKW=_n('view')
_rz(z,fKW,'class',19,e,s,gg)
var cLW=_v()
_(fKW,cLW)
if(_oz(z,20,e,s,gg)){cLW.wxVkey=1
}
var hMW=_v()
_(fKW,hMW)
if(_oz(z,21,e,s,gg)){hMW.wxVkey=1
}
var oNW=_v()
_(fKW,oNW)
if(_oz(z,22,e,s,gg)){oNW.wxVkey=1
}
var cOW=_v()
_(fKW,cOW)
if(_oz(z,23,e,s,gg)){cOW.wxVkey=1
}
cLW.wxXCkey=1
hMW.wxXCkey=1
oNW.wxXCkey=1
cOW.wxXCkey=1
_(b3V,fKW)
var oPW=_mz(z,'selected-cinema',['bind:closeSelectDialog',24,'cinemas',1,'isShow',2],[],e,s,gg)
_(b3V,oPW)
var lQW=_mz(z,'selected-city',['bind:closeSelectDialog',27,'cities',1,'isShow',2],[],e,s,gg)
_(b3V,lQW)
o4V.wxXCkey=1
x5V.wxXCkey=1
_(r,b3V)
_ic(x[2],e_,x[0],e,s,r,gg);
aZV.pop()
t1V.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/order-detail.wxml'] = [$gwx42_XC_43, './pages/xuanfa/spring-festival/order-detail.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/order-detail.wxml'] = $gwx42_XC_43( './pages/xuanfa/spring-festival/order-detail.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/order-detail.js";define("pages/xuanfa/spring-festival/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},i=require("../constant/_image"),a=require("../constant/_index"),o=require("../_cloud-cinema"),n=e(require("../../../scripts/date2")),r=e(require("../../../tpl/ad-banner")),s=getApp();s.MoviePage({val_cid:"c_movie_bdxziniq",data:{invoiceIcon:i.invoiceIcon,orderDetail:{},infoList:[],isShowInvoiceIcon:!1,showServicePerson:!1,copyIcon:i.copyIcon,tipInfo:{},showPayButton:!1,showShareButton:!1,showConfirmButton:!1,showAgainButton:!1,showCinemaDialog:!1,showCityDialog:!1},onLoad:function(e){this.options=e;var t={cityId:(s.$location.city||{}).id||1,userId:(s.getUser()||{}).userId||"",params:{movieId:this.options.movieId}};this.adBanner=new r.default({page:this,positionIds:"1392",params:{orderId:e.orderId}}),this.adBanner.render(t),this.isSpringFestival=Number(this.options.pageType)===a.subType.spring_festival},onShow:function(){this.fetchOrderDetail()},fetchOrderDetail:function(){var e=this;(0,o.orderDetail)(this.options.orderId).then((function(t){if(t&&t.orderId){var o=t||{},r=o.status,u=o.remainPaytime,c=o.orderCreateTime,d=o.invoiceStatusCode,l=o.useAreaSetting,h=void 0===l?{}:l,p=a.orderStatus.will_pay,m=a.orderStatus.timeout,v=a.orderStatus.pay_fail,f=a.orderStatus.success_create_fail;r===p&&u>=0?(t.timeDesc="请在"+new n.default(1e3*u).toString("mm:ss")+"内完成付款",e.payTimer=setInterval((function(t){var a=e.data.orderDetail,o=void 0===a?{}:a;o.remainPaytime-=1;var r=new n.default(1e3*o.remainPaytime).toString("mm:ss");o.timeDesc="请在"+r+"内完成付款",o.remainPaytime<0&&(clearInterval(e.payTimer),o.status=4,o.statusMsg="支付失败",o.statusIcon=i.orderStatusIcon.closed,o.timeDesc="订单日期："+c,e.initButton(o),e.setData({showServicePerson:!1})),e.setData({orderDetail:o})}),1e3)):t.timeDesc="订单日期："+c;var g;g=r===p||r===m?i.orderStatusIcon.will_pay:r===v||r===f?i.orderStatusIcon.closed:i.orderStatusIcon.success,t.goodsPic=s.img(t.goodsPic,140,140),t.statusIcon=g;var w=[];t.totalAmount&&w.push({name:"总计金额",value:t.totalAmount+"元"}),t.ticketCount&&w.push({name:"座位数",value:t.ticketCount+"/"+t.scale}),t.receiveLimit&&w.push({name:"每人限领数量",value:t.receiveLimit}),t.receivePeriod&&w.push({name:"领取时效",value:t.receivePeriod}),t.receiveRule&&w.push({name:"领取规则",value:t.receiveRule}),t.dimTypeDesc&&w.push({name:"影片版本",value:t.dimTypeDesc});var y=h||{},I=y.cinemaList,D=void 0===I?[]:I,S=y.cityList,_=void 0===S?[]:S;D&&D.length>0&&(w.push({name:"观影地点限制",value:"指定影院使用",action:"showCinemaDialog"}),t.useAreaSetting.cinemaList=D.map((function(e){return e.name=e.cinemaName,e}))),_&&_.length>0&&(w.push({name:"观影地点限制",value:"指定城市使用",action:"showCityDialog"}),t.useAreaSetting.cityList=_.map((function(e){return e.nm=e.cityName,e}))),D&&0!==D.length||_&&0!==_.length||w.push({name:"观影地点限制",value:"全国上映影城均可使用"});var T=!e.isSpringFestival&&d===a.invoiceStatus.success;e.initTipInfo(t),e.initButton(t),e.setData({orderDetail:t,infoList:w,isShowInvoiceIcon:T,showServicePerson:r===p},(function(){e.viewReport()}))}}))},initTipInfo:function(e){var t=this,i=e||{},o=i.type,n=i.status,r=i.hasDrawnBonusCount,s=i.applyNum,u=i.canOrderAgain,c=i.remainBonusCount,d=i.receiveType,l=a.orderStatus.success_created_coupon,h=a.orderStatus.close_no_refund,p=a.orderStatus.close_refund_success,m=a.orderStatus.close_refund_fail,v="",f="",g={1:"领取",2:"确认"};if(o===a.orderCouponType.wx)switch(n){case l:c>0?(v=d===a.orderReceiveType.confirm?"已发放"+(r||0)+"张，"+(s||0)+"人待确认":"还有"+c+"张未领取",(new Date).getTime()>=e.activityEndTimestamp?f="活动已结束":this.updateShareTime((new Date).getTime(),e.activityEndTimestamp)):(v="已发放"+(r||0)+"张",f=1===u?"红包已全部发完，快去再来一单吧！":"活动已结束");break;case h:c>0?(v="还有"+c+"张未"+g[d],f="活动已结束"):(v="已全部"+g[d],f=1===u?"红包已全部发完，快去再来一单吧！":"活动已结束");break;case p:f="剩余张数钱款将原路退回",v="已"+g[d]+(r||0)+"张，剩余"+(c||0)+"张";break;case m:f="剩余张数退款失败，请联系微信"+e.weiXinCustomer,v="已"+g[d]+(r||0)+"张，剩余"+(c||0)+"张"}this.setData({tipInfo:{tipTitle:v,tipDesc:f}},(function(){t.viewReport()}))},updateShareTime:function(e,i){var a=this;this.timer||(this.timer=setInterval((function(e){var t=(new Date).getTime();a.updateShareTime(t,i)}),1e3));var o="";if(i>=e){var n=(i-e)/1e3,r=Math.floor(n/3600),s=Math.floor(n/60)%60,u=Math.floor(n%60);r<=9&&(r="0"+r),s<=9&&(s="0"+s),u<=9&&(u="0"+u),o=r+"小时"+s+"分"+u+"秒前可再次分享"}else clearInterval(this.timer),o="活动结束";this.setData({tipInfo:t({},this.data.tipInfo,{tipDesc:o})})},initButton:function(e){var t=this,i=e||{},o=i.type,n=i.status,r=i.canOrderAgain,s=i.remainBonusCount,u=i.receiveType,c=a.orderStatus.will_pay,d=a.orderStatus.success_created_coupon,l=a.orderStatus.close_no_refund,h=a.orderStatus.pay_fail,p=a.orderStatus.close_refund_success,m=a.orderStatus.close_refund_fail,v=a.orderStatus.success_create_fail,f=!1,g=!1,w=!1,y=!1,I=function(){return!t.isSpringFestival&&1===r};o===a.orderCouponType.wx&&(n===c?f=!0:n===h||n===l||n===p||n===m||n===v?y=I():n===d&&(s>0?(g=!0,u!==a.orderReceiveType.confirm||this.isSpringFestival||(w=!0)):y=I())),this.setData({showPayButton:f,showShareButton:g,showConfirmButton:w,showAgainButton:y,showBtn:f||g||w||y},(function(){t.viewReport()}))},copyText:function(e){var t=e.currentTarget.dataset.text;wx.setClipboardData({data:t,success:function(){wx.showToast({title:"复制成功",icon:"none"})}})},gotoInvoice:function(){var e=this.data.orderDetail.billUrl+"&token="+s.$user.token;s.goto(e)},gotoJumpUrl:function(){var e=this.data.orderDetail.jumpUrl+"&token="+s.$user.token;s.goto(e)},gotoAgain:function(){var e=this.data.orderDetail;this.getOpenerEventChannel().emit("orderOneMore",{movieId:e.movieId,orderId:e.orderId});var t=getCurrentPages();if(t){var i=0;t.forEach((function(e,t){"pages/xuanfa/cloud-cinema/index"===e.route&&(i=t)}));var a=t.length-(i+1);wx.navigateBack({delta:a})}},payOrder:function(){var e=this,t=this.options.orderId;(0,o.submitPay)(t).catch((function(t){return e.reportError(t)}))},showCinemaDialog:function(){this.setData({showCinemaDialog:!this.data.showCinemaDialog})},showCityDialog:function(){this.setData({showCityDialog:!this.data.showCityDialog})},onTapAdBanner:function(e){this.adBanner.onTapAdBanner(e)},onBannerChagne:function(e){this.adBanner.onBannerChagne(e.detail.current)},onPullDownRefresh:function(){this.fetchOrderDetail()},toShareOrder:function(){var e=this.options.orderId,t="/pages/xuanfa/"+(this.isSpringFestival?"spring-festival":"cloud-cinema")+"/order-share?orderId="+e;s.goto(t)},onUnload:function(){this.timer&&clearInterval(this.timer),this.payTimer&&clearInterval(this.payTimer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/order-detail.js'});require("pages/xuanfa/spring-festival/order-detail.js");$gwx42_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_44 || [];
function gz$gwx42_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[2,'&&'],[[7],[3,'isShowInvoice']],[[7],[3,'invoiceUrl']]])
Z([[2,'&&'],[[7],[3,'orderList']],[[6],[[7],[3,'orderList']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'orderList']])
Z(z[3])
Z([[9],[[8],'order',[[7],[3,'item']]],[[8],'isSpringFestival',[[7],[3,'isSpringFestival']]]])
Z([3,'order-item'])
Z([[7],[3,'showNoDataView']])
Z([[2,'!'],[[7],[3,'isSpringFestival']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_44=true;
var x=['./pages/xuanfa/spring-festival/order-list.wxml','../component/order-item/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_44_1()
var tSW=e_[x[0]].i
var eTW=e_[x[0]].j
_ai(tSW,x[1],e_,x[0],1,1)
var bUW=_n('view')
_rz(z,bUW,'class',0,e,s,gg)
var oVW=_v()
_(bUW,oVW)
if(_oz(z,1,e,s,gg)){oVW.wxVkey=1
}
var xWW=_v()
_(bUW,xWW)
if(_oz(z,2,e,s,gg)){xWW.wxVkey=1
var oXW=_v()
_(xWW,oXW)
var fYW=function(h1W,cZW,o2W,gg){
var o4W=_v()
_(o2W,o4W)
var l5W=_oz(z,8,h1W,cZW,gg)
var a6W=_gd(x[0],l5W,e_,d_)
if(a6W){
var t7W=_1z(z,7,h1W,cZW,gg) || {}
var cur_globalf=gg.f
o4W.wxXCkey=3
a6W(t7W,t7W,o4W,gg)
gg.f=cur_globalf
}
else _w(l5W,x[0],1,626)
return o2W
}
oXW.wxXCkey=2
_2z(z,5,fYW,e,s,gg,oXW,'item','index','index')
}
else if(_oz(z,9,e,s,gg)){xWW.wxVkey=2
var e8W=_v()
_(xWW,e8W)
if(_oz(z,10,e,s,gg)){e8W.wxVkey=1
}
e8W.wxXCkey=1
}
oVW.wxXCkey=1
xWW.wxXCkey=1
_(r,bUW)
_ic(x[2],e_,x[0],e,s,r,gg);
tSW.pop()
eTW.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/order-list.wxml'] = [$gwx42_XC_44, './pages/xuanfa/spring-festival/order-list.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/order-list.wxml'] = $gwx42_XC_44( './pages/xuanfa/spring-festival/order-list.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/order-list.js";define("pages/xuanfa/spring-festival/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../constant/_image"),r=require("../constant/_index"),a=require("../_cloud-cinema"),i=require("../../../scripts/date2"),o=(e=i)&&e.__esModule?e:{default:e},n=getApp();n.MoviePage({val_cid:"c_movie_05gt6xfb",data:{arrowIcon:t.rightArrowYellow,orderList:[],page:1,hasMore:!0,showNoDataView:!1,noDataIcon:t.noThingIcon,isShowInvoice:!1,invoiceUrl:""},onLoad:function(e){this.options=e,this.handleQuery(),this.getInvoiceUrl()},handleQuery:function(){var e=this.options.pageType;this.pageType=Number(e)||r.subType.cloud_cinema;var t=this.pageType===r.subType.spring_festival;t&&wx.setNavigationBarTitle({title:"购买记录"}),this.setData({isSpringFestival:t})},orderOneMore:function(e){var t=e.currentTarget.dataset,r=t.movieid,a=t.orderid;this.getOpenerEventChannel().emit("orderOneMore",{movieId:r,orderId:a}),n.goto(-1)},getInvoiceUrl:function(){var e=this;(0,a.invoiceEntrance)().then((function(t){e.setData({invoiceUrl:t.url})})).catch((function(t){e.reportError(t)}))},getOrderList:function(e){var t=this;wx.showLoading({title:"正在加载",mask:!0}),(0,a.orderList)(e,this.pageType).then((function(r){return 0!==r.length&&r||t.setData({hasMore:!1,showNoDataView:1===e}),r})).then((function(e){return e.map((function(e){var t="",a=e||{},i=a.status,s=a.receiveType,c=a.remainTicket,u=a.ticketCount,d=a.hasDrawnBonusCount,h=a.applyNum,p=(a.remainTime,a.type),l=r.orderStatus.will_pay,m=r.orderStatus.success_will_create_coupon,v=r.orderStatus.success_created_coupon,g=r.orderStatus.close_no_refund,f=r.orderStatus.close_refund_success,T=r.orderStatus.close_refund_fail,_=r.orderStatus.success_create_fail;switch(i){case l:t=new o.default(1e3*e.remainTime).toString("mm:ss");break;case m:t="红包活动创建中";break;case v:s===r.orderReceiveType.confirm?(e.showConfirmCoupon=1,t="已发放"+d+"张，"+h+"人待确认"):c>0?t="还有"+c+"张未领取":u>0&&u===d&&(t="已全部领取"),u>0&&p===r.orderCouponType.wx&&u-d>0&&(e.showShareCoupon=1);break;case g:t="已全部领取";break;case f:c>0&&(t=c+"张未领，钱款已原路退回");break;case T:t="退款失败，联系微信maoyanxuanfa";break;case _:t="退款原路返回"}return e.goodsPic=n.img(e.goodsPic,140,140),e.remainTicketText=t,e}))})).then((function(r){wx.hideLoading();var a=t.data,i=a.orderList,o=a.isSpringFestival;t.setData({orderList:1!==e?i.concat(r):r,isShowInvoice:!o,page:e},(function(){t.updatePayTime(),t.viewReport()}))})).catch((function(r){wx.hideLoading(),t.setData({showNoDataView:1===e}),t.reportError(r)}))},updatePayTime:function(){var e=this;clearInterval(this.timer);var t=0;this.timer=setInterval((function(r){var a=e.data.orderList;t=0,a=a.map((function(e){return 0===e.status&&(e.remainTime>0?(e.remainTime-=1,e.remainTicketText=new o.default(1e3*e.remainTime).toString("mm:ss"),t++):(e.status=3,e.statusMsg="已关闭",e.remainTicketText="订单超时")),e})),t?e.setData({orderList:a}):clearInterval(e.timer)}),1e3)},onReachBottom:function(){var e=this.data,t=e.page;e.hasMore&&this.getOrderList(t+1)},payOrder:function(e){var t=this,r=e.currentTarget.dataset.order;this.stats("b_movie_whdsfzna_mc");var i=this.data.isSpringFestival;(0,a.submitPay)(r.orderId,i).catch((function(e){return t.reportError(e)}))},gotoApplyJumpUrl:function(e){var t=e.currentTarget.dataset.order.applyJumpUrl+"&token="+n.$user.token;n.goto(t)},gotoOrderDetail:function(e){var t=e.currentTarget.dataset.order;this.stats("b_movie_qiazf4po_mc",{order_id:t.orderId});var r=this.getOpenerEventChannel();wx.navigateTo({url:"/pages/xuanfa/spring-festival/order-detail?orderId="+t.orderId+"&pageType="+this.pageType,events:{orderOneMore:function(e){r.emit("orderOneMore",e)}}})},gotoInvoice:function(){var e=this.data.invoiceUrl;n.goto(e)},onShow:function(){this.getOrderList(this.data.page)},onHide:function(){this.timer&&clearInterval(this.timer)},onUnload:function(){this.timer&&clearInterval(this.timer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/order-list.js'});require("pages/xuanfa/spring-festival/order-list.js");$gwx42_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_45 || [];
function gz$gwx42_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'instructions']])
Z([3,'margin: 15rpx 30rpx; padding-bottom: 0'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_45=true;
var x=['./pages/xuanfa/spring-festival/order-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_45_1()
var o0W=e_[x[0]].j
var xAX=_mz(z,'instructions',['instructions',0,'instructionsStyle',1],[],e,s,gg)
_(r,xAX)
_ic(x[1],e_,x[0],e,s,r,gg);
o0W.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/order-share.wxml'] = [$gwx42_XC_45, './pages/xuanfa/spring-festival/order-share.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/order-share.wxml'] = $gwx42_XC_45( './pages/xuanfa/spring-festival/order-share.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/order-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/order-share.js";define("pages/xuanfa/spring-festival/order-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(n,a){try{var o=t[n](a),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var t,r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},i=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],i=!0,n=!1,a=void 0;try{for(var o,s=e[Symbol.iterator]();!(i=(o=s.next()).done)&&(r.push(o.value),!t||r.length!==t);i=!0);}catch(e){n=!0,a=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("../constant/_image"),a=require("../constant/_index"),o=require("../_cloud-cinema"),s=require("../../../scripts/wxacode-unlimit"),c=require("../../../scripts/utils"),h=(t=c)&&t.__esModule?t:{default:t},u=getApp(),d=1662,g=0;u.MoviePage({val_cid:"c_movie_vinj0oul",data:{shareInfo:{},shareImageUrl:"",arrowIcon:n.rightArrowYellow,instructions:[]},onLoad:function(e){this.options=e,this.requestNum=0,e.from&&wx.setNavigationBarTitle({title:"购买成功"}),wx.showLoading({title:"分享图生成中",mask:!0}),this.time=+new Date,this.fetchData(),wx.hideShareMenu&&wx.hideShareMenu()},handleInstructions:function(){var e=this;(0,o.getInstructions)(a.subType.spring_festival).then((function(t){e.setData({instructions:t})})).catch((function(){e.reportError({message:"云包场 - 获取规则失败",err:err})}))},fetchData:function(e){var t=this;this.requestNum++,this.fetchDataTimer&&clearTimeout(this.fetchDataTimer),g=0,this.handleInstructions();var r=a.subType.spring_festival;(0,o.shareInfo)(this.options.orderId,r).then((function(r){if(!r||!r.orderId||!r.bonusId)return t.requestNum<3?void(t.fetchDataTimer=setTimeout((function(){t.fetchData()}),200)):void wx.showToast({title:"图片生成失败",icon:"none"});var n=function(e){t.setData({shareImageUrl:e})};t.setData({shareInfo:r});var a=r.sharePictureUrl;if(!a||e){var o=u.img(r.posterUrl||r.imageUrl);Promise.all([u.wx2promiseify(wx.getImageInfo,{src:o}),(0,s.getRockQRCode)({pageUrl:r.shareUrl||"",pathDesc:"分享红包"})]).then((function(e){var n=i(e,2),a=n[0],o=n[1];return t.drawImage(r,o,a)})).then((function(e){n(e)})).catch((function(e){wx.hideLoading(),t.reportError({message:"云包场 - 分享图生成失败",err:e}),wx.showToast({title:"图片生成失败",icon:"none"})}))}else n(a)})).catch((function(e){wx.hideLoading(),t.reportError({message:"云包场 - 分享图生成失败",err:e}),wx.showToast({title:"图片生成失败",icon:"none"})}))},drawImage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this,i=arguments[1],n=arguments[2],a=this.createMovieImageObj(t,n),s=this.createMovieTicketBgObj(),c=this.createMovieTicketSloganObj(),h=this.createTimeArr(t),f=this.createDashedDividerObj(),l=this.createBaseInfoArr(t),m=l.avatarImgArr,x=l.baseInfoTextArr,p=this.createQRCodeArr(t,i),v=p.qrCodeImgArr,w=p.qrCodeRectArr,y=p.qrCodeTextArr;d=g;var I=this.createBgObj(t),T={width:750,height:d,rectArr:[I].concat(w),imgArr:[a,s,c,f].concat(m,v),avatarArr:[],circleArr:[],textArr:[].concat(h,x,y),shapeArr:[]},A={activityId:"FCC90DCE030488D44B7643C3BB9DBAAA",activityKey:"WcqhFlyuWtfToIM6FivIaIUswl98RA==",drawData:T};return u.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(A).end().then((function(e){return e.body})).then(function(){var t=e(regeneratorRuntime.mark((function e(t){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=4;break}return i=u.img(t.data,750,d),(0,o.cacheSharePicture)(i,r.options.orderId),e.abrupt("return",i);case 4:return e.abrupt("return","");case 5:case"end":return e.stop()}}),e,r)})));return function(e){return t.apply(this,arguments)}}())},createBgObj:function(e){return{drawType:"rect",x:0,y:0,zIndex:1,height:d,width:750,lineWidth:1,borderRadius:0,backgroundColor:e.backgroundColor}},createMovieImageObj:function(e,t){var r=e.posterUrl||e.imageUrl,i=970;t.height&&t.width&&(i=Math.floor(t.height/t.width*690));var n={drawType:"image",x:30,y:g+=30,zIndex:2,height:i,width:690,url:u.img(r,{w:690,h:i,c:0})};return g+=i,n},createMovieTicketBgObj:function(){return{drawType:"image",x:30,y:g,zIndex:2,height:600,width:690,url:u.img("https://p0.meituan.net/ingee/64b67d13985c69e59057762071060174306649.png",{w:690,h:600,c:0})}},createMovieTicketSloganObj:function(){var e={drawType:"image",x:65,y:g+=40,zIndex:3,height:79,width:620,url:u.img("https://p0.meituan.net/ingee/ea8df7e414fb4f98d6a71f52eff6f56c36496.png",{w:620,h:79,c:0})};return g+=79,e},createTimeArr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=[],i=0,n=24,a={drawType:"text",y:g+=20,zIndex:3,fontSize:n,lineHeight:n,fontWeight:"500",fontFamily:"PingFangSC-Medium",textAlign:"left",color:"#222222",textBaseline:"top"};if(1===e.type){i=24,n=24;var o=r({},a,{text:e.orderStartTime,x:60}),s=r({},a,{text:"观影地点 全国任意影城",x:690,textAlign:"right"});t.push(o,s)}return g+=i+20,t},createDashedDividerObj:function(){return{drawType:"image",x:60,y:g,zIndex:3,height:113,width:630,url:u.img(n.dashedDividerImg,{w:630,h:113,c:0})}},createBaseInfoArr:function(e){var t=[],i=[];if(e.showAvatar){var a=e.avatar||n.defaultAvatarUrl;t.push({drawType:"image",x:60,y:g+20,zIndex:3,height:72,width:72,url:u.img(a,{w:72,h:72}),borderRadius:36})}var o=g+27,s=o+30,c={drawType:"text",text:"送券人",zIndex:3,fontSize:20,fontWeight:"300",fontFamily:"PingFangSC-Light",textAlign:"left",color:"#222222",textBaseline:"top"},h={drawType:"text",zIndex:3,fontSize:26,fontWeight:550,fontFamily:"PingFangSC-Regular",textAlign:"left",color:"#EB0029",textBaseline:"top"};return i.push(r({},c,{text:"送券人",x:140,y:o}),r({},h,{text:e.nickName,x:140,y:s}),r({},c,{text:"影片",x:396,y:o}),r({},h,{text:e.movieName,x:396,y:s})),g+=131,{avatarImgArr:t,baseInfoTextArr:i}},createQRCodeArr:function(e,t){var r=[],n=[];r.push({drawType:"image",x:310,y:g,zIndex:3,height:130,width:130,url:u.img(t,130,130)});var a="领取截止至"+h.default.formatDate(new Date(e.orderEndTime),"MM月dd日 hh:mm:ss"),o=e.centerMessageList,s=i(void 0===o?[]:o,2),c=s[0],d=s[1];this.canvasContext=wx.createCanvasContext("centerMessage1"),this.canvasContext.font="22px PingFangSC-Light";var f=Math.ceil(this.canvasContext.measureText(c).width)+67;return n.push({drawType:"text",text:c,x:67,y:g+150,zIndex:3,fontSize:22,lineHeight:22,fontWeight:"300",fontFamily:"PingFangSC-Light",textAlign:"left",color:"#222222",textBaseline:"top"},{drawType:"text",text:d,x:f,y:g+150,zIndex:3,fontSize:22,lineHeight:22,fontWeight:"500",fontFamily:"PingFangSC-Medium",textAlign:"left",color:"#222222",textBaseline:"top"},{drawType:"text",text:a,x:201,y:g+188,zIndex:3,fontSize:24,lineHeight:24,fontWeight:"500",textAlign:"left",color:"#222222",textBaseline:"top"}),g+=303,{qrCodeImgArr:r,qrCodeRectArr:[],qrCodeTextArr:n}},downloadPromise:function(e){return new Promise((function(t,r){/^((http|wxfile):\/\/tmp)/.test(e)?t(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t(e.tempFilePath)},fail:function(e){r(e)}})}))},checkSetting:function(e){wx.getSetting({success:function(t){t&&"getSetting:ok"===t.errMsg&&(!1===t.authSetting["scope.writePhotosAlbum"]?wx.showModal({content:"检测到您未打开微信图片保存授权。开启授权，即可保存图片。",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){}})}}):e())}})},saveImage:function(){var t=this;this.stats("b_movie_p295yfcr_mc",{order_id:this.options.orderId}),this.checkSetting(e(regeneratorRuntime.mark((function e(){var r,i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"正在保存图片...",mask:!0}),r=t.data.shareImageUrl,e.next=4,t.downloadPromise(r);case 4:i=e.sent,wx.authorize({scope:"scope.writePhotosAlbum",success:function(){u.saveImageToPhotosAlbum({filePath:i,success:function(e){wx.hideLoading(),t.toast("已保存到你的相册，快去分享吧！")},fail:function(e){wx.hideLoading()}})},fail:function(e){wx.hideLoading()}});case 6:case"end":return e.stop()}}),e,t)}))))},gotoDetail:function(){var e=this.options.orderId;this.stats("b_movie_3xt2xw0j_mc"),u.goto("/pages/xuanfa/spring-festival/order-detail?orderId="+e+"&pageType="+a.subType.spring_festival)},gotoEditPoster:function(){var e=this.data.shareInfo,t=this;wx.navigateTo({url:"/pages/xuanfa/spring-festival/edit-poster?movieId="+e.movieId+"&seatAmount="+e.count+"&limitType="+e.type+"&orderId="+e.orderId,events:{updateUserInfo:function(){setTimeout((function(){wx.showLoading({title:"分享图生成中",mask:!0})}),500),t.fetchData(!0)}}})},onShareAppMessage:function(){var e=this.data.shareInfo,t=void 0===e?{}:e,r=t.movieName,i=t.nickName,n=t.shareUrl,a=t.imageUrl,o=t.posterUrl||a,s={title:i+"送您一张"+(r?"《"+r+"》":"")+"观影红包",path:n};return this.stats("b_movie_ergu5gvl_mc",{order_id:this.options.orderId}),o&&(s.imageUrl=u.img(o)),s},finishLoading:function(){wx.hideLoading()},loadFailed:function(){this.toast("图片加载失败，请稍后尝试"),wx.hideLoading()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/order-share.js'});require("pages/xuanfa/spring-festival/order-share.js");$gwx42_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_46 || [];
function gz$gwx42_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([3,'#FFD498'])
Z([3,''])
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[6])
Z([3,'page-container'])
Z([3,'envelope'])
Z([3,'envelope-up'])
Z([[2,'&&'],[[7],[3,'canReceive']],[[7],[3,'orderMaterialInfo']]])
Z([[2,'!'],[[7],[3,'isCouponInfoLoading']]])
Z([3,'coupon'])
Z([3,'result-desc-tip'])
Z([[7],[3,'isReceiveSuccess']])
Z(z[15])
Z([[7],[3,'movieInfo']])
Z([[7],[3,'canReceive']])
Z(z[12])
Z(z[18])
Z(z[18])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_46=true;
var x=['./pages/xuanfa/spring-festival/receive-envelope.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_46_1()
var fCX=e_[x[0]].j
var cDX=_mz(z,'custom-navigation',['showBackImage',-1,'customStyle',0,'id',1,'navBgColor',1,'navigationText',2],[],e,s,gg)
_(r,cDX)
var hEX=_mz(z,'exception',['bindrefresh',4,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,hEX)
var oFX=_n('view')
_rz(z,oFX,'class',8,e,s,gg)
var aJX=_n('view')
_rz(z,aJX,'class',9,e,s,gg)
var bMX=_n('view')
_rz(z,bMX,'class',10,e,s,gg)
var oNX=_v()
_(bMX,oNX)
if(_oz(z,11,e,s,gg)){oNX.wxVkey=1
}
var xOX=_v()
_(bMX,xOX)
if(_oz(z,12,e,s,gg)){xOX.wxVkey=1
var oPX=_n('view')
_rz(z,oPX,'class',13,e,s,gg)
var cRX=_n('view')
_rz(z,cRX,'class',14,e,s,gg)
var hSX=_v()
_(cRX,hSX)
if(_oz(z,15,e,s,gg)){hSX.wxVkey=1
var oTX=_v()
_(hSX,oTX)
if(_oz(z,16,e,s,gg)){oTX.wxVkey=1
}
oTX.wxXCkey=1
}
else{hSX.wxVkey=2
}
hSX.wxXCkey=1
_(oPX,cRX)
var fQX=_v()
_(oPX,fQX)
if(_oz(z,17,e,s,gg)){fQX.wxVkey=1
}
fQX.wxXCkey=1
_(xOX,oPX)
}
oNX.wxXCkey=1
xOX.wxXCkey=1
_(aJX,bMX)
var tKX=_v()
_(aJX,tKX)
if(_oz(z,18,e,s,gg)){tKX.wxVkey=1
}
var eLX=_v()
_(aJX,eLX)
if(_oz(z,19,e,s,gg)){eLX.wxVkey=1
}
tKX.wxXCkey=1
eLX.wxXCkey=1
_(oFX,aJX)
var cGX=_v()
_(oFX,cGX)
if(_oz(z,20,e,s,gg)){cGX.wxVkey=1
}
var oHX=_v()
_(oFX,oHX)
if(_oz(z,21,e,s,gg)){oHX.wxVkey=1
}
var lIX=_v()
_(oFX,lIX)
if(_oz(z,22,e,s,gg)){lIX.wxVkey=1
}
cGX.wxXCkey=1
oHX.wxXCkey=1
lIX.wxXCkey=1
_(r,oFX)
_ic(x[1],e_,x[0],e,s,r,gg);
fCX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/receive-envelope.wxml'] = [$gwx42_XC_46, './pages/xuanfa/spring-festival/receive-envelope.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/receive-envelope.wxml'] = $gwx42_XC_46( './pages/xuanfa/spring-festival/receive-envelope.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/receive-envelope";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/receive-envelope.js";define("pages/xuanfa/spring-festival/receive-envelope.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],o=!0,n=!1,a=void 0;try{for(var r,c=t[Symbol.iterator]();!(o=(r=c.next()).done)&&(i.push(r.value),!e||i.length!==e);o=!0);}catch(t){n=!0,a=t}finally{try{!o&&c.return&&c.return()}finally{if(n)throw a}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../constant/_coupon"),o=require("../constant/_image"),n=require("../constant/_index"),a=t(require("../../../scripts/date2")),r=t(require("../../../scripts/md5")),c=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}(require("../../../scripts/utils")),s=getApp(),u=1,p=2;s.MoviePage({val_cid:"c_movie_gfaqtksn",data:{BONUS_STATUS_RESULT:i.BONUS_STATUS_RESULT,BONUS_STATUS_TIP:i.BONUS_STATUS_TIP,movieInfo:null,orderMaterialInfo:null,canReceive:!1,exception:{type:0},isCouponInfoLoading:!0,envelopCoverAnimation:{},envelopBottomAnimation:{},receiveBtnAnimation:{},coupon50Animation:{},coupon100Animation:{},coupon30Animation:{},handIcon:s.img(o.handIcon,140,140),couponImg:{coupon100:s.img(o.coupon100,108,190),coupon30:s.img(o.coupon30,140,180),coupon50:s.img(o.coupon50,111,200)},booth:o.booth},onLoad:function(t){var e=this;this.options=t||{},this.options.activity_id=t.activityCode,this.activitySubType=n.subType.spring_festival,s.checkLogin({success:function(){e.initData()}})},onunload:function(){this.animationTimer&&clearTimeout(this.animationTimer)},initData:function(){this.options.activityCode&&this.getEnvelopeData()},getEnvelopeData:function(){var t=this,e=this.options.activityCode,o=s.getPropSafely("$user",s,{}).token,n=void 0===o?"":o;this.loading(!0),s.request().get("/api/envelope/toGet.json").host("promotion").query({activityCode:e,activitySubType:this.activitySubType}).header({token:n,"content-type":"application/json"}).end().then((function(e){var o=s.getPropSafely("body.data",e);if(!o)throw new Error(s.getPropSafely("body.errMsg",e,"云包场-春节活动获取红包信息失败"));var n=o.toDraw;if(n){var a=o.orderMaterialInfo,r=void 0===a?{}:a,c=r.avatar,u=r.nickName;t.setData({canReceive:n,orderMaterialInfo:{avatar:s.img(c,130,130)||i.DEFAULT_AVATAR,nickName:u||i.DEFAULT_NICKNAME}}),t.loading(!1)}else t.receiveEnvelope(p,(function(){t.setData({canReceive:n})}))})).catch((function(e){t.loading(!1),t.toast("网络请求出错，请稍后重试"),t.reportError(e),t.setInitStatus(e)}))},receiveEnvelope:function(t,o){var n=this,a=this.options.activityCode,u=s.getPropSafely("$user",s,{}),v=u.token,d=void 0===v?"":v,l=u.openId,m=void 0===l?"":l,f=s.getPropSafely("$location",s,{}),y=f.city,S=void 0===y?{}:y,g=f.latitude,h=f.longitude;s.riskWrapper((function(u){var v=e(u,3),l=v[1],f=v[2],y=parseInt(Date.now()/1e3),T={time_stamp:y,version:s.version,appletsFingerprint:JSON.stringify(f),deviceInfoByQQ:JSON.stringify(l),activityCode:a,activitySubType:n.activitySubType,sign:(0,r.default)(c.stringConcat(JSON.stringify(l),m,d,y,a))};S.id&&(T.cityId=S.id),(g||h)&&(T.location=JSON.stringify({longitude:h,latitude:g})),s.request().post("/api/envelope/receive.json").host("promotion").header({token:d,uuid:s.$uuid,openId:m,clientType:9}).send(T).end().then((function(t){if(!(t&&t.body&&t.body.data))throw new Error("云包场直接领取 receive.json 券信息为空");var e=t.body.data||{},r=e.bonusStatus,c=void 0===r?5:r,u=e.bonusValue,p=e.themeInfo,v=void 0===p?{}:p,d=e.movieInfo,l=void 0===d?{}:d,m=v||{},f=m.couponUseStartTime,y=void 0===f?"":f,S=m.couponUseEndTime,g=void 0===S?"":S,h=m.limitUseValue;l&&l.imgUrl&&(l.imgUrl=s.img(l.imgUrl,128,180)),c===i.BONUS_STATUS_MAP.receiveSuccess&&n.stats("b_movie_xgzcaikh_mc",{movie_id:l.id,custom:{activity_id:n.options.activityCode}}),n.setData({limitUseValue:h,bonusValue:u,bonusStatus:c,isReceiveSuccess:n.isReceivedSuccess(c),couponUseStartTime:n.handleCouponTime(y),couponUseEndTime:n.handleCouponTime(g),btnClassName:n.handleBtnStyle(c),isCouponInfoLoading:!1,movieInfo:l,movieDetails:s.getPropSafely("details",l,[]),activityCode:a},(function(){n.viewReport()})),o&&o(),n.loading(!1)})).catch((function(e){n.toast("网络请求出错，请稍后重试"),n.reportError(e),t===p&&n.setInitStatus(e),n.loading(!1)}))}))},handleCouponTime:function(t){if(t)return(0,a.default)(t).toString("yyyy-MM-dd")},handleBtnStyle:function(t){if(t)return{1:"end",2:"empty"}[t]},isReceivedSuccess:function(t){return t===i.BONUS_STATUS_MAP.receiveSuccess||t===i.BONUS_STATUS_MAP.received},gotoCinema:function(){var t=this.data,e=t.movieInfo,i=void 0===e?{}:e,o=t.isReceiveSuccess,n=(i||{}).id;o&&s.goto("/pages/cinemasub/movie?movieId="+n)},gotoSpringFestivalHome:function(){var t=s.getPropSafely("movieInfo.id",this.data);s.goto("/pages/xuanfa/spring-festival/index?movieId="+t)},clickReceive:function(){var t=this;this.receiveEnvelope(u,(function(){t.clickReceiveAnimation(),setTimeout((function(){t.setData({canReceive:!1})}),200)}))},clickReceiveAnimation:function(){var t=this,e=wx.createAnimation({duration:300});e.opacity(0),e.translateY(-s.rpx2px(725)).step();var i=wx.createAnimation({duration:40});e.opacity(0).step();var o=wx.createAnimation({duration:300});o.translate(-110,-99).step();var n=wx.createAnimation({duration:300});n.translate(108,-95).step();var a=wx.createAnimation({duration:300});a.translate(-140,99).step(),this.setData({envelopCoverAnimation:e.export(),envelopBottomAnimation:i.export(),coupon50Animation:o.export(),coupon100Animation:n.export(),coupon30Animation:a.export()});var r=wx.createAnimation({duration:40});r.opacity(0).step(),this.animationTimer=setTimeout((function(){t.setData({receiveBtnAnimation:r.export()})}),260)},setInitStatus:function(t){t&&this.setData({exception:{type:2}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/receive-envelope.js'});require("pages/xuanfa/spring-festival/receive-envelope.js");$gwx42_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_47 || [];
function gz$gwx42_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getCoupon'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'!'],[[7],[3,'isCouponInfoLoading']]])
Z([3,'watching-team'])
Z([a,[3,'background: '],[[7],[3,'backgroundColor']]])
Z([a,[3,'coupon-info '],[[7],[3,'couponInfoClass']]])
Z([[7],[3,'isCharteredApply']])
Z([3,'initData'])
Z([[7],[3,'countDownParams']])
Z([[2,'!'],[[7],[3,'isViewingApply']]])
Z([[7],[3,'isShowCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'director']],[[6],[[7],[3,'movie']],[3,'stars']]])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'COUPON_STATUS']],[1,'SUCCESS']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isViewingApply']]],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'COUPON_STATUS']],[3,'APPLY_SUCCESS']]]])
Z([[7],[3,'isViewingApply']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_47=true;
var x=['./pages/xuanfa/watching-team/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_47_1()
var oVX=e_[x[0]].j
var aXX=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,aXX)
var lWX=_v()
_(r,lWX)
if(_oz(z,4,e,s,gg)){lWX.wxVkey=1
var tYX=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var x3X=_n('view')
_rz(z,x3X,'class',7,e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,8,e,s,gg)){o4X.wxVkey=1
var o8X=_mz(z,'count-down',['bind:callback',9,'params',1],[],e,s,gg)
_(o4X,o8X)
}
else if(_oz(z,11,e,s,gg)){o4X.wxVkey=2
}
var f5X=_v()
_(x3X,f5X)
if(_oz(z,12,e,s,gg)){f5X.wxVkey=1
}
var c6X=_v()
_(x3X,c6X)
if(_oz(z,13,e,s,gg)){c6X.wxVkey=1
}
var h7X=_v()
_(x3X,h7X)
if(_oz(z,14,e,s,gg)){h7X.wxVkey=1
}
o4X.wxXCkey=1
o4X.wxXCkey=3
f5X.wxXCkey=1
c6X.wxXCkey=1
h7X.wxXCkey=1
_(tYX,x3X)
var eZX=_v()
_(tYX,eZX)
if(_oz(z,15,e,s,gg)){eZX.wxVkey=1
}
var b1X=_v()
_(tYX,b1X)
if(_oz(z,16,e,s,gg)){b1X.wxVkey=1
}
var o2X=_v()
_(tYX,o2X)
if(_oz(z,17,e,s,gg)){o2X.wxVkey=1
}
eZX.wxXCkey=1
b1X.wxXCkey=1
o2X.wxXCkey=1
_(lWX,tYX)
}
_ic(x[1],e_,x[0],e,s,r,gg);
lWX.wxXCkey=1
lWX.wxXCkey=3
oVX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/watching-team/index.wxml'] = [$gwx42_XC_47, './pages/xuanfa/watching-team/index.wxml'];else __wxAppCode__['pages/xuanfa/watching-team/index.wxml'] = $gwx42_XC_47( './pages/xuanfa/watching-team/index.wxml' );
	;__wxRoute = "pages/xuanfa/watching-team/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/watching-team/index.js";define("pages/xuanfa/watching-team/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}function e(t){return t&&t.__esModule?t:{default:t}}var i=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],n=!0,r=!1,o=void 0;try{for(var a,s=t[Symbol.iterator]();!(n=(a=s.next()).done)&&(i.push(a.value),!e||i.length!==e);n=!0);}catch(t){r=!0,o=t}finally{try{!n&&s.return&&s.return()}finally{if(r)throw o}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("../constant/_coupon"),r=require("../_watching-team"),o=e(require("../../../scripts/date2")),a=e(require("../../../scripts/md5")),s=t(require("../../../scripts/utils")),c=t(require("../_shared")),u=getApp();u.MoviePage({val_cid:"c_movie_rj09vmsi",data:{COUPON_STATUS:n.COUPON_STATUS,WATCHING_TEAM_STATUS_TIP:n.WATCHING_TEAM_STATUS_TIP,REPORT_STATUS:n.REPORT_STATUS,status:n.COUPON_STATUS.OVER_APPLY,catImg:u.img(n.CAT_IMG,{w:500,c:0}),movieBg:u.img(n.MOVIE_BG,600,300),arrowImg:u.img(n.ARROW_IMG),isCouponInfoLoading:!0,backgroundColor:n.DEFAULT_BG_COLOR,remarksInput:"",movie:{},ticket:{},countDownParams:{},exception:{type:0},loading:!0,userInput:{},city:{},locateCity:u.$location&&u.$location.city&&u.$location.city.nm||""},onLoad:function(t){var e=this;this.opts=t,u.checkLogin({success:function(){e.getCoupon()}})},onShow:function(){this.initCity()},initCity:function(){var t=u.get("watching-team-city")||u.$location.city||{};this.setData({city:t})},getCoupon:function(){var t=this,e=(this.opts||{}).activityId;(0,r.apply)(e).then((function(i){var r=i.movie,a=i.ticket,s=i.backgroundColor,c=i.status,d=i.statusDesc,p=i.contents,l=n.COUPON_STATUS.CAN_APPLY,g=n.COUPON_STATUS.FAIL,h=n.COUPON_STATUS.SUCCESS,f=n.COUPON_STATUS.APPLY_SUCCESS,m=n.COUPON_STATUS.OVER_APPLY;if(c!==n.COUPON_STATUS.BOUGHT){var v="",y=c===l,S=[l,h,f].indexOf(c)>-1;y?v="short-info":c===f&&(v="apply-success"),r&&r.imageUrl&&(r.imageUrl=u.img(r.imageUrl,170,240));var T="活动截止日期 "+(0,o.default)(a&&a.drawEndTime||"").toString("yyyy-MM-dd HH:mm:ss"),_="";c===h?_=u.img(n.SUCCESS_TAG,120,104):c===g?_=u.img(n.FAIL_TAG,120,104):c===f&&(_=u.img(n.CONFIRMING_TAG,120,104)),t.setData({isViewingApply:y,isShowCoupon:S,movie:r||{},ticket:a||{},tagImg:_,drawEndTime:T,status:c||m,statusDesc:d||"参与人数过多",backgroundColor:s||n.DEFAULT_BG_COLOR,countDownParams:{key:"draw-end-time",endTime:a&&a.drawEndTime,showHour:!0,charteredStyle:!0},isCouponInfoLoading:!1,couponInfoClass:v,exception:{type:0},contents:p})}else wx.redirectTo({url:"/pages/xuanfa/watching-team/uploadCommentImg?activityId="+e})})).catch((function(e){t.reportError({message:"观影团 - 获取信息失败",err:e}),t.setInitStatus(e)}))},getUserName:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(r,o){try{var a=e[r](o),s=a.value}catch(t){return void i(t)}if(!a.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function e(){var i,n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.userInput,e.next=3,c.getUserNickName();case 3:n=e.sent,i.nickName=n,t.setData({userInput:i,isShowModal:!1});case 6:case"end":return e.stop()}}),e,t)})))()},toggleWish:function(){var t=this,e=this.data.movie,i=e.isWantSee,n=e.movieId,r=i?"delete":"post";c.toggleWish(r,n).then((function(n){if(n){var r=i?"已取消想看":"已标记想看";e.isWantSee=!i,t.setData({movie:e}),t.toast(r)}})).catch((function(e){t.toast("系统繁忙, 请稍后重试～"),t.reportError(e)}))},onUserInput:function(t){var e=this.data.userInput;e[t.target.id]=t.detail.value,this.setData({userInput:e})},submitApply:function(){var t=this,e=this.data,i=e.userInput,n=e.city,o=i.phone,a=i.gender,s=i.birth,c=i.nickName;return this.stats("b_moviepro_gwaxrhqm_mc"),o&&11===o.length&&Number(o)?o&&a&&s&&n&&c?(this.loadingWithTitle({isLoading:!0,title:"报名中"}),void(0,r.sensitiveWord)(c).then((function(e){e.illegal?(t.loadingWithTitle({isLoading:!1}),t.toast("名称含有敏感词，请重新填写")):t.riskWrapper()})).catch((function(e){t.reportError({message:"观影团 - 敏感词校验接口失败",err:e}),t.riskWrapper()}))):void this.toast("请输入信息后提交申请"):void this.toast("请输入11位手机号")},riskWrapper:function(){var t=this;this.subscribeMessage(),u.riskWrapper((function(e){var n=i(e,2),c=n[0],d=n[1],p=t.opts.activityId,l=t.data,g=l.userInput,h=l.city,f=g.phone,m=g.gender,v=g.birth,y=g.nickName,S=u||{},T=S.$location,_=void 0===T?{}:T,I=S.$user,C=void 0===I?{}:I,O=S.$systemInfo,A=void 0===O?{}:O,w=C||{},U=w.token,N=void 0===U?"":U,P=w.openId,b=void 0===P?"":P,k=_||{},E=k.city,M=void 0===E?{}:E,L=k.latitude,W=k.longitude,x=A&&A.platform;"ios"!==x&&"android"!==x&&(x="other");var G=parseInt(Date.now()/1e3),D={clientType:x,time_stamp:G,version:u.version,appletsFingerprint:JSON.stringify(d),deviceInfoByQQ:JSON.stringify(c),sign:(0,a.default)(s.stringConcat(JSON.stringify(c),b,N,G,p))};M.id&&(D.cityId=M.id),(L||W)&&(D.location=JSON.stringify({longitude:W,latitude:L}));var R={activityId:p,cityId:h.id,phone:f,gender:Number(m),birth:(0,o.default)(v).toString("yyyy-MM-dd"),nickName:y};(0,r.register)(R,D).then((function(e){t.loadingWithTitle({isLoading:!1}),e&&e.success?(t.toast("申请成功!"),t.getCoupon()):e&&e.errMsg?t.toast(e.errMsg):t.toast("申请失败,请稍后再试!")})).catch((function(e){t.loadingWithTitle({isLoading:!1});var i=e.message||"申请失败,请稍后再试!";t.toast(i),t.reportError(e)}))}))},subscribeMessage:function(){var t=this;this.requestSubscribeMessage({tplKey:"xuanfa_chartered",scene:"operational",biz:"other",isShowGuide:!0,isShowReOpenGuide:!0}).then((function(e){"always"!==e.type||e.allAccept||t.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1)})).catch((function(t){return t}))},copyCode:function(){this.stats("b_moviepro_qelrflug_mc"),wx.setClipboardData({data:"猫眼观影团",success:function(t){wx.showToast({title:"复制成功"})}})},setInitStatus:function(t){t&&this.setData({exception:{type:2}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/watching-team/index.js'});require("pages/xuanfa/watching-team/index.js");$gwx42_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_48 || [];
function gz$gwx42_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z([3,'upload'])
Z([[7],[3,'isUploaded']])
Z([[7],[3,'uploadType']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[7],[3,'isPreview']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_48=true;
var x=['./pages/xuanfa/watching-team/uploadCommentImg.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_48_1()
var o0X=e_[x[0]].j
var aBY=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,aBY)
var lAY=_v()
_(r,lAY)
if(_oz(z,4,e,s,gg)){lAY.wxVkey=1
var tCY=_n('view')
_rz(z,tCY,'class',5,e,s,gg)
var eDY=_v()
_(tCY,eDY)
if(_oz(z,6,e,s,gg)){eDY.wxVkey=1
}
else{eDY.wxVkey=2
var oFY=_v()
_(eDY,oFY)
var xGY=function(fIY,oHY,cJY,gg){
var oLY=_v()
_(cJY,oLY)
if(_oz(z,9,fIY,oHY,gg)){oLY.wxVkey=1
}
oLY.wxXCkey=1
return cJY
}
oFY.wxXCkey=2
_2z(z,7,xGY,e,s,gg,oFY,'item','index','index')
}
var bEY=_v()
_(tCY,bEY)
if(_oz(z,10,e,s,gg)){bEY.wxVkey=1
}
eDY.wxXCkey=1
bEY.wxXCkey=1
_(lAY,tCY)
}
_ic(x[1],e_,x[0],e,s,r,gg);
lAY.wxXCkey=1
o0X.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/watching-team/uploadCommentImg.wxml'] = [$gwx42_XC_48, './pages/xuanfa/watching-team/uploadCommentImg.wxml'];else __wxAppCode__['pages/xuanfa/watching-team/uploadCommentImg.wxml'] = $gwx42_XC_48( './pages/xuanfa/watching-team/uploadCommentImg.wxml' );
	;__wxRoute = "pages/xuanfa/watching-team/uploadCommentImg";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/watching-team/uploadCommentImg.js";define("pages/xuanfa/watching-team/uploadCommentImg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,i){try{var o=t[r](i),s=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}var t=require("../_watching-team"),n=getApp();n.MoviePage({data:{commentImg:[],isLoading:!0,exception:{type:0},uploadType:[{},{name:"猫眼"},{name:"打卡图"},{name:"朋友圈"},{name:"豆瓣"},{name:"微博"},{name:"其他"}]},onLoad:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.opts=t,n.checkLogin({success:function(){a.getCommentImg()}}),e.next=4,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(e){a.reportError(e)}));case 4:a._uploadImage=e.sent;case 5:case"end":return e.stop()}}),e,a)})))()},getCommentImg:function(){var a=this,r=this.opts.activityId;(0,t.getImage)(r).then(function(){var t=e(regeneratorRuntime.mark((function e(t){var r,i,o,s,c,m,u,g,h,f;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.movie,i=void 0===r?{}:r,o=t.imageList,s=void 0===o?[]:o,c=Boolean(s&&s.length),m=c?"2":"1",u=c?"已上传":"未上传",a.stats("pageView","",{custom:{tab_id:m,tab_name:u}},"c_moviepro_z2elm5rs"),g=[],h=[],!(s&&s.length>0)){e.next=15;break}return e.next=10,Promise.all(s.map((function(e){return n.wx2promiseify(wx.getImageInfo,{src:n.img(e.cloudImageUrl)})})));case 10:if(e.t0=e.sent,e.t0){e.next=13;break}e.t0=[];case 13:f=e.t0,s.forEach((function(e,t){var n=f[t]||{},a=n.height,r=n.width;if(a&&r){var i=330*a/r;h.push({channelId:e.channelId,url:e.cloudImageUrl,imgHeight:i})}g[e.channelId]=e.cloudImageUrl}));case 15:i&&i.imageUrl&&(i.imageUrl=n.img(i.imageUrl,65,92)),a.setData({isLoading:!1,movie:i||{},imageList:s||[],isUploaded:c,commentImg:g,commentImgInfo:h},(function(){return a.queueImg()}));case 17:case"end":return e.stop()}}),e,a)})));return function(e){return t.apply(this,arguments)}}()).catch((function(e){a.reportError({message:"观影团 - 获取截图评论失败",err:e}),a.loading(!1),a.toast("网络请求出错，请稍后重试"),a.setInitStatus(e)}))},queueImg:function(){var e=this.data.commentImgInfo;if(e&&!(e.length<=0)){var t=e.splice(0,1),n=e.splice(0,1),a=t[0].imgHeight,r=n[0].imgHeight;e.forEach((function(e){a<=r?(t.push(e),a+=e.imgHeight):(n.push(e),r+=e.imgHeight)})),this.setData({commentImgPosterLeft:t,commentImgPosterRight:n,commentImgInfo:[]})}},chooseImage:function(e){var t=this;wx.chooseImage({count:1,sizeType:["compressed"],success:function(n){var a=n.tempFiles;if(a&&a.length>=1){if(a[0].size/1024/1024>5)return void t.toast("请上传小于5M的图片!");t.loadingWithTitle({isLoading:!0,title:"图片上传中",duration:3e4}),t._uploadImage(a[0].path).then((function(n){if(t.loadingWithTitle({isLoading:!1}),!/^http/.test(n))throw new Error("选择图片失败!");var a=t.data.commentImg;a[e.currentTarget.dataset.channel]=n,t.setData({commentImg:a})})).catch((function(e){t.reportError(e)}))}}})},saveCommentImg:function(){var e=this,n=this.data,a=n.commentImg,r=n.uploadType,i=n.imageList,o=void 0===i?[]:i;if(this.stats("b_moviepro_a7xh7yra_mc"),a[1]&&a[2]){var s=(this.opts||{}).activityId,c=[];r.forEach((function(e,t){var n=void 0;o.forEach((function(e){e.channelId===t&&(n=e.id)})),c.push({url:a[t],channelId:t,id:n})})),(0,t.saveImage)(s,c).then((function(t){if(!t||!t.success)throw new Error("/api/receive/saveCommentImage.json 观影团上传截图信息失败!");e.toast("上传成功!"),e.getCommentImg()})).catch((function(t){e.reportError({message:"观影团 - 上传评论截图失败",err:t})}))}else this.toast("请先选择图片!")},setInitStatus:function(e){e&&this.setData({exception:{type:2}})},previewImage:function(e){this.setData({url:e.currentTarget.dataset.url,isPreview:e.currentTarget.dataset.show,previewChannel:e.currentTarget.dataset.channel})},deletePic:function(e){var t=this.data.commentImg;t.splice(e.currentTarget.dataset.channel,1,""),this.setData({commentImg:t,isPreview:!1,url:""})},reUpload:function(){this.stats("b_moviepro_e6spmsua_mc"),this.setData({isUploaded:!1})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/watching-team/uploadCommentImg.js'});require("pages/xuanfa/watching-team/uploadCommentImg.js");