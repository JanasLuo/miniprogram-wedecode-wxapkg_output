var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/adpage/item/adpacket/adpacket',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/adpage/item/item',{"navigationBarTitleText":"京东购物-商品详情","usingComponents":{"Adpacket":"./adpacket/adpacket"}});__wxCodeSpace__.addTemplateDependencies("pages/adpage/item/item",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={"m_./pages/adpage/item/item.wxml:getConfig":np_3,"m_./pages/adpage/item/item.wxml:getCouponName":np_0,"m_./pages/adpage/item/item.wxml:relativeTime":np_1,"m_./pages/adpage/item/item.wxml:setCount":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/adpage/item/item.wxml']={};
f_['./pages/adpage/item/item.wxml']['setPrice'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/adpage/item/item.wxml']['setPrice']();
f_['./pages/adpage/item/item.wxml']['getCouponName'] =nv_require("m_./pages/adpage/item/item.wxml:getCouponName");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = function nv_getCouponName(nv_couponType,nv_couponlmitType){var nv_couponName = '';if (nv_couponType == '0'){nv_couponName = '京券';if (nv_couponlmitType == '2' || nv_couponlmitType == '3'){nv_couponName = '店铺京券'}} else if (nv_couponType == '1'){nv_couponName = '东券';if (nv_couponlmitType == '2' || nv_couponlmitType == '3'){nv_couponName = '店铺东券'}} else if (nv_couponType == '2'){nv_couponName = '运费券'};return(nv_couponName)};return nv_module.nv_exports;}
f_['./pages/adpage/item/item.wxml']['relativeTime'] =nv_require("m_./pages/adpage/item/item.wxml:relativeTime");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = function nv_relativeTime(nv_time,nv_now){nv_now=undefined===nv_now?Date.nv_now():nv_now;var nv_leftSeconds = (nv_now - nv_time) / 1000;if (nv_leftSeconds < 60){return('刚刚')} else if (nv_leftSeconds < 3600){return(Math.nv_floor(nv_leftSeconds / 60) + '分钟前')} else if (nv_leftSeconds < 86400){return(Math.nv_floor(nv_leftSeconds / 3600) + '小时前')} else {return(Math.nv_floor(nv_leftSeconds / 86400) + '天前')}};return nv_module.nv_exports;}
f_['./pages/adpage/item/item.wxml']['setCount'] =nv_require("m_./pages/adpage/item/item.wxml:setCount");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_count){var nv_countStr = nv_count ? ('' + nv_count):'';if (nv_countStr.nv_length > 4){return('' + nv_countStr.nv_slice(0,nv_countStr.nv_length - 4) + 'w')};return(nv_countStr)});return nv_module.nv_exports;}
f_['./pages/adpage/item/item.wxml']['getConfig'] =nv_require("m_./pages/adpage/item/item.wxml:getConfig");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = function nv_getConfig(nv_lpcfgMessage,nv_pos){var nv_lpconfig = nv_parseInt(nv_lpcfgMessage,16);if (nv_isNaN(nv_lpconfig)){return(true)} else {return((nv_lpconfig & (1 << nv_pos)) != 0)}};return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx41();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/adpage/elk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ElkReport=void 0;var t=function(){function e(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),t}}(),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../common/cookie-v2/cookie")),o=require("@base/datetime"),i=function(){function i(t){e(this,i),this.project=t.project||"",this.reportid=t.reportid||"",this.scene=wx.getLaunchOptionsSync().scene,this.referrer=JSON.stringify(wx.getLaunchOptionsSync().query),this.sku=wx.getLaunchOptionsSync().query.sku||"",this.pin=r.getCookie("pin"),this.cookie=r.getCookie()}return t(i,[{key:"elkreport",value:function(e){e.sku&&(this.sku=e.sku);var t=[{type:e.type||"id",project:this.project||"",reportid:this.reportid||"",id:e.id||"",reportDate:(0,o.format)(Date.now(),"yyyy-MM-ddTh:m:s.S")+"+0800",scene:this.scene,referrer:this.referrer,url:JSON.stringify(this.getpageItems()),sku:this.sku,pin:this.pin,cookie:this.cookie}];wx.request({url:"https://wi.jd.com/itemtools/elkreport",data:t,method:"POST",success:function(e){}})}},{key:"getpageItems",value:function(){for(var e=getCurrentPages(),t=[],r=e.length>3?3:e.length,o=e.length-1;o>=e.length-r;o--){var i={};i.options=e[o].options,i.route=e[o].route,t.push(i)}return t}}]),i}();exports.ElkReport=i;
},{isPage:false,isComponent:false,currentFile:'pages/adpage/elk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/adpage/item/adpacket/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.receivePacket=exports.getHit=void 0;var e=require("../../../../common/request/request"),t={RECEIVE_PACKET:"https://wi.jd.com/fcgi-bin/item/sendcouponnew",GET_HIT:"https://wi.jd.com/fcgi-bin/item/gethit"},r="adszPacket_wxapp_"+(new Date).getTime()+"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)});exports.getHit=function(x,n,i,o){var s=JSON.stringify(x),u={url:t.GET_HIT,data:{itemUrl:s,env:9,businessId:n,exp:i?1:0,sku:o,reportId:r},channel:"http-direct"};return e.request.get(u).then(function(e){return e.body})},exports.receivePacket=function(x,n,i,o,s,u,c){var a=JSON.stringify(x),d={url:t.RECEIVE_PACKET,data:{itemUrl:a,env:9,phone:"",businessId:i,idntity:o,sku:n,fp:s,eid:u,exp:c,reportId:r},channel:"http-direct"};return e.request.get(d).then(function(e){return e.body})};
},{isPage:false,isComponent:false,currentFile:'pages/adpage/item/adpacket/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/adpage/item/item_api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:y;return"dev"===r?e+"_dev":"pre"===r?e+"_pre":"prod"===r?"getorderinfo"===e||"submitorder"===e?"aditem_"+e:e:void console.error("环境错误")}function r(i){var n=this,o=i.sku,a=i.areaid,s=i.url;if(O[o])return d.default.resolve(O[o]);var c=!s,f={priority:"HIGH",verifyCode:m,url:I,color:!0,channel:"http-direct",data:{body:(0,v.objToQuerystring)({sku:o,areaid:a,datatype:1,u_source:"wx_app",t:Math.random()}),appid:"aditem_wx_jd",functionId:e("adview"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}};return p.request.get(f).then(function(e){var i=e.body;if("0"!==i.errCode&&n.$goto("/pages/item/detail/detail",{sku:o},"redirectTo"),i.errCode&&"20160304"===i.errCode)return d.default.reject("该商品已被删除");if(i.redirectUrl&&c){var s={datatype:"1",areaid:a};return r({url:l.createURL(i.redirectUrl.replace("&areaid=&","&"),s)})}return i.huanUrl?(i.huanSku=u("sku",i.huanUrl),i):(O[o]=t(i),O[o])}).catch(function(e){return d.default.reject(e)})}function t(e){var r=e.item,t=e.promomiao,a=e.skuName,u=e.image,s=e.stock,c=e.blacklist,d=r.skuMark,p=r.spAttr,l=r.skuType,f=r.skuId,v=r.category,h=void 0===v?[]:v,m=JSON.parse(d).presale,y=e.price&&e.price.p>0?e.price.p:"暂无定价",I=p.jgys&&1==+p.jgys?e.price.m:"";g.log("接口返回的信息:",e);var O=!1;if(c&&c.category&&0!==c.category.length&&(O=c.category.some(function(e){return e.every(function(e,r){return!e||+e==+h[r]})})),O||t||m||+p.isOverseaPurchase>0||1==+p.isKO||2==+p.isFlashPurchase||1==+p.YuShou||1==+p.YuShouNoWay||1==+p.HYKHSP||2==+l||3==+l)return{skuId:f,skuName:a,price:y,headImage:u,needRedirectToWQ:!0};var _={skuId:f,skuName:a,skuType:l,headImage:u,price:y,marketPrice:I,stock:s,spAttr:p,goodComment:+e.goodComment||0,descriptionId:r.description,category:r.category,images:r.image,isWareOff:1!=+r.warestatus,saleUnit:r.saleUnit&&"null"!==r.saleUnit?r.saleUnit:"个",isPop:r.isPop,isZiying:!r.isPop,venderId:+r.venderID,saleProp:r.saleProp,salePropSeq:r.salePropSeq,propList:r.newColorSize,pingou:e.pingou};return _.canBuy=!0,i(_),n(_),o(_,e),_}function i(e){var r=e.stock,t=e.spAttr,i=e.venderId,n=!1,o=!0,a="",u=t.is7ToReturn;"1"===u||null==u?n=!0:"0"===u?n=!1:o=!1,r.promiseYX&&"service_qitiantuihuo"===r.promiseYX.iconCode&&(a=r.promiseYX.iconTip?r.promiseYX.iconTip.replace("支持7天无理由退货",""):"");var s=!1,c="",d=[].concat(r.eir||[]).concat(r.ir||[]);g.log("当前的stock的ir和eir信息:",d);var p=!0,l=!1,f=void 0;try{for(var v,h=d[Symbol.iterator]();!(p=(v=h.next()).done);p=!0){var m=v.value;"pop_PaymentCod"===m.iconCode&&(s=!0),"free_delivery_zhong"!==m.iconCode&&"free_delivery"!==m.iconCode||(c=m.iconSrc)}}catch(e){l=!0,f=e}finally{try{!p&&h.return&&h.return()}finally{if(l)throw f}}var y="",I="",O=i?(r.self_D||r.D||{vender:"京东"}).vender:null,_=r.self_D?r.self_D.id:r.D?r.D.id:"";if(r.shortTitle&&r.serviceInfo)y=r.shortTitle,I=r.serviceInfo;else{r.serviceInfo&&(I=r.serviceInfo.replace(/<.*?>/gi,""));var x=I.split(/[，,]/),b=(x[0]||"").replace(/\s+/g,""),w=(x[1]||"").replace(/\s+/g,"");t.isExpByjd||~b.indexOf("京东")&&-1===b.indexOf(O)?y=!i||/^[并 ]?提供/.test(w)?"京东发货&售后":"京东发货&"+w.replace(/提供.+/,"")+"售后":~b.indexOf(O)&&(y="商家发货&"+(~w.indexOf("京东")?"京东":"")+"售后")}return y=y||"发货&售后",Object.assign(e,{show7t:o,is7ToReturn:n,is7ToReturnExtra:a,isCashDelivery:s,deliveryRule:c,sendTip:y,sendDetail:I,venderName:O,shopId:_})}function n(e){try{var r=e.saleProp,t=e.salePropSeq,i=e.propList,n=e.skuId,o=!0,a=Object.create(null),u=Object.create(null),s=i[i.findIndex(function(e){return e.skuId==n})]||null;g.log("获取商品维度信息(skuId, propList, currentProp):",n,i,s);for(var c in r)if(r.hasOwnProperty(c)&&r[c]&&t[c].length>0&&t[c][0]){t[c].length>1&&(o=!1);var d={};d.text=r[c],d.values=t[c],a[c]=d,u[c]=s?s[c]||"":""}return Object.assign(e,{props:a,isOnlySku:o,currentProps:u})}catch(e){console.error(e)}}function o(e,r){function t(r){e.canBuy=!1,e.tips=r||e.tips}var i=e.price,n=e.spAttr,o=e.category,a=e.isWareOff,u=e.skuId,s=e.stock,d=r.item.venderID,p=r.feetype;if(!a){if("暂无定价"===i&&t(),o&&o.length>2){var l=c(o,3),f=l[0],v=l[1],g=l[2];"13314"===f?t():"4938"===f&&"9392"!==g||~" 1195 13046 13121 13532 13680 5156 ".indexOf(" "+g+" ")?t():"12632"===v?t():"9847"!==f&&"9855"!==f||!s.vsc?"6980"==g?t():"12274"==g?t("抱歉，该商品暂不支持在此购买"):"12856"==g&&t("抱歉，该商品暂不支持在此购买"):t()}if(n&&((n.isLOC>0||"1"===n.HYKHSP||n.isPickingGoods>0||"1"===n.isFlimPrint||1*n.isWeChatStock>0&&!(1*n.isWeChatStock&1))&&t(),"1"!==n.isSelfService&&"2"!==n.isSelfService&&"5"!==n.isSelfService&&"1"!=n.GiftsGoods&&"1"!=n.isJMa&&"1"!==n.isPackBox&&"1"!==n.isGiftCard||t("抱歉，该商品不支持单独购买")),"117761"==d&&t(),"591371"!==d&&"198809"!==d||t(),p&&p.datas&&p.datas){if(p.dis)return void t("抱歉，合约机暂不支持在此购买");for(var h in p.datas)if(p.datas[h].feetypes[0].sku==u&&"100"==p.datas[h].feetypes[0].ft)return;t("抱歉，合约机暂不支持在此购买")}return e}t("抱歉，该商品已下柜")}function a(e){return!(!e||!(e.indexOf("//")>=0||e.indexOf("360buyimg")>=0))}function u(e,r){if(!r)return null;e=e.replace(/[[\]]/g,"\\$&");var t=new RegExp("[?&]"+e+"(=([^&#]*)|&|#|$)").exec(r);return t?t[2]?decodeURIComponent(t[2].replace(/\+/g," ")):"":null}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getHit=exports.receiveCoupon=exports.getCouponList=exports.getpromoteinfo=exports.getpingoupayinfo=exports.getVideo=exports.getSales=exports.getOrders=exports.getDetailInfo=exports.initItem=void 0;var s=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},c=function(){function e(e,r){var t=[],i=!0,n=!1,o=void 0;try{for(var a,u=e[Symbol.iterator]();!(i=(a=u.next()).done)&&(t.push(a.value),!r||t.length!==r);i=!0);}catch(e){n=!0,o=e}finally{try{!i&&u.return&&u.return()}finally{if(n)throw o}}return t}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),d=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../libs/promise.min.js")),p=require("../../../common/request/request"),l=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../common/url_utils")),f=require("../../../common/logger.js"),v=require("@base/url"),g=new f.Logger("简易商详 adpage/item/item_api"),h={ITEM_INFO:"https://wi.jd.com/adview/adview",ORDER_LIST:"https://wi.jd.com/fcgi-bin/marquee_banner",SALES:"https://wi.jd.com/fcgi-bin/item_sales",VIDEO_ITEM:"https://wi.jd.com/fcgi-bin/item/getvideourl",GET_PINGOU_PAY_INFO:"https://wi.jd.com/fcgi-bin/item/getpingoupayinfo",GET_PROMOTE_PRICE_INFO:"https://wi.jd.com/aditem/bannerinfo",GET_COUPONLIST:"https://wi.jd.com/fcgi-bin/item/getskucouponinfo",RECEIVE_COUPON:"https://wi.jd.com/fcgi-bin/item/receivecouponinfo",GET_HIT:"https://wi.jd.com/fcgi-bin/item/gethit"},m="342a9",y="prod",I="dev"===y?"https://beta-api.m.jd.com":"https://api.m.jd.com",O={},_={};exports.initItem=r,exports.getDetailInfo=function(e,r,t){if(r=+r||1,t=t||"d"+e,!e||2===r||3===r)return d.default.resolve([]);var i={skuId:e,k:t},n=JSON.stringify(i);if(_[n])return d.default.resolve(_[n].concat());var o={method:"GET",priority:"HIGH",verifyCode:m,url:I+"/service/go.action",color:!0,channel:"http-direct",dataType:"jsonp",data:s({appid:"aditem_wx_jd",functionId:"weixin_service_go_action"},i),header:{"Content-Type":"application/x-www-form-urlencoded"}};return p.request.get(o).then(function(e){var r=e.body;if(!r||!r.content)return _[n]=[],[];r=(r=r.content).replace(/[\\\r\n]/gi,"");var t=[],i=/background-image:url\(['"]?([^"')]*)['"]?\)/gi,o=void 0;for(o=i.exec(r);o;){var u=o[1];a(u)&&t.push(u),o=i.exec(r)}var s=/<img.*?src=["']([^"']*)["']/gi;for(o=s.exec(r);o;){var c=o[1];a(c)&&t.push(c),o=s.exec(r)}return _[n]=t.concat(),t})},exports.getOrders=function(e){var r=e.venderId,t=e.size,i=void 0===t?20:t;if(!r)return d.default.resolve([]);var n={url:h.ORDER_LIST,data:{size:i,venderid:r,t:Math.random()},channel:"http-direct"};return p.request.get(n).then(function(e){var r=e.body;if(!r||0!=+r.errCode)throw console.log("WI商详订单接口调用失败 response >>>>>>>>>",e),new Error("接口返回失败: ["+r.errCode+"]");return r.data.map(function(e){return{user:e.pin,time:new Date(e.time+"+08:00").getTime(),id:e.orderId}})})},exports.getSales=function(e){var r={url:h.SALES,data:{sku:e},channel:"http-direct"};return p.request.get(r).then(function(e){return e.body})},exports.getVideo=function(e){var r={url:h.VIDEO_ITEM,data:{sku:e},channel:"http-direct"};return p.request.get(r).then(function(e){return e.body})},exports.getpingoupayinfo=function(e,r){return p.request.get({url:h.GET_PINGOU_PAY_INFO,data:{sku:e,platform:r},channel:"http-direct"}).then(function(e){return e.body})},exports.getpromoteinfo=function(r){return p.request.post({verifyCode:m,url:I,color:!0,channel:"http-direct",data:{body:JSON.stringify(r),appid:"aditem_wx_jd",functionId:e("bannerinfo"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}}).then(function(e){return e.body}).catch(function(e){d.default.reject(e)})},exports.getCouponList=function(e,r,t,i){var n={url:h.GET_COUPONLIST,data:{sku:e,couponQueryType:r,mobileType:t,reportid:i},channel:"http-direct"};return p.request.get(n).then(function(e){return e.body})},exports.receiveCoupon=function(e,r,t){var i=JSON.stringify(r),n={url:h.RECEIVE_COUPON,data:{batchId:e.batchId,roleId:e.roleId,encryptedKey:e.encryptedKey,itemUrl:i,env:9,eid:"",fp:"",reportid:t},channel:"http-direct"};return p.request.get(n).then(function(e){return e.body})},exports.getHit=function(e,r){var t=JSON.stringify(e),i={url:h.GET_HIT,data:{itemUrl:t,env:9,reportId:r},channel:"http-direct"};return p.request.get(i).then(function(e){return e.body})};
},{isPage:false,isComponent:false,currentFile:'pages/adpage/item/item_api.js'});$gwx41_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_0 || [];
function gz$gwx41_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWin']])
Z([3,'hide'])
Z([3,'Packet_Flow'])
Z([3,'PacketFlow'])
Z([3,'bubble'])
Z([3,'login_Win'])
Z([3,'Packet_Win'])
Z([[2,'=='],[[7],[3,'couponKind']],[1,'0']])
Z([3,'Packet_Coup'])
Z([[2,'!='],[[7],[3,'couponStyle']],[1,3]])
Z([[2,'=='],[[7],[3,'couponStyle']],[1,3]])
Z([[2,'!=='],[[7],[3,'couponKind']],[1,'0']])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_0=true;
var x=['./pages/adpage/item/adpacket/adpacket.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1,'id',2],[],e,s,gg)
var oD=_mz(z,'view',['catch:tap',4,'class',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',6,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,10,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',12,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,14,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(hG,lK)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/adpage/item/adpacket/adpacket.wxml'] = [$gwx41_XC_0, './pages/adpage/item/adpacket/adpacket.wxml'];else __wxAppCode__['pages/adpage/item/adpacket/adpacket.wxml'] = $gwx41_XC_0( './pages/adpage/item/adpacket/adpacket.wxml' );
	;__wxRoute = "pages/adpage/item/adpacket/adpacket";__wxRouteBegin = true;__wxAppCurrentFile__="pages/adpage/item/adpacket/adpacket.js";define("pages/adpage/item/adpacket/adpacket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/finger-report/index")),e=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}(require("./api.js"));new t.JDComponent({properties:{identityName:String,skuId:String,useExp:Boolean,bussinessId:Number},data:{pageObj:{},loginFlag:1,fp:"",eid:"",packetEnd:0,gethitRes:{winpopText:"",exp:0,pin:"",winpop:0},couponInfo:{},showWin:!1,quota:"",discount:"",couponKind:"",couponStyle:"",limitStr:"",couponLim:"",formatTime:{hours:0,minutes:0,seconds:0,mseconds:0}},ready:function(){var t=this,e=getCurrentPages(),a=e&&e.length&&e[e.length-1]&&e[e.length-1].options||{};this.data.pageObj=a;var n=new o.default({from:"4"});n.report().then(function(){t.data.eid=n.fmInfo.eid||"",t.data.fp=n.fmInfo.fp||"",t.init()})},methods:{init:function(){var t=this;e.getHit(this.data.pageObj,this.data.bussinessId,this.data.useExp,this.data.skuId).then(function(o){t.setData({gethitRes:o.data}),1==t.data.gethitRes.winpop&&t.setPacket()})},setPacket:function(){var t=this;e.receivePacket(this.data.pageObj,this.data.skuId,this.data.bussinessId,this.data.identityName,this.data.fp,this.data.eid,this.data.gethitRes.exp).then(function(o){t.setData({couponInfo:o.data.coupon||{},showWin:0==o.errCode&&o.data.coupon&&0!=o.data.coupon.batchId,quota:28==o.data.coupon.couponStyle||3==o.data.coupon.couponStyle?o.data.coupon.discountItems[0].quota:o.data.coupon.quota,discount:28==o.data.coupon.couponStyle||3==o.data.coupon.couponStyle?o.data.coupon.discountItems[0].discount:o.data.coupon.discount,couponKind:o.data.coupon.couponKind,limitStr:o.data.coupon.limitStr,couponStyle:o.data.coupon.couponStyle}),t.setData({couponLim:28==o.data.coupon.couponStyle?"每满"+t.data.quota+"元可用":"满"+o.data.coupon.quota+"元可用"}),t.getCouponTimeLeft(o.data.coupon.endTime)})},getCouponTimeLeft:function(t){var o=this;this._timeSroll&&this.$clearInterval(this._timeSroll),0<t&&(this._timeSroll=this.$setInterval(function(){t=o.doScroll(t)},100))},doScroll:function(t){t=this.data.couponInfo.endTime-Date.now();var o=this.getTimeDetail(t);return t>0&&this.setData({formatTime:o}),t},getTimeDetail:function(t){var o=t;if(!(o<=0)){var e=0,a=0,n=0,i=Math.floor(o%1e3/100);return o=parseInt(o,10)||0,o=Math.floor(o/1e3),e=Math.floor(o/3600),o-=3600*e,a=Math.floor(o/60),n=o-60*a,{hours:e,minutes:a,seconds:n,mseconds:i}}},hide:function(){this.setData({showWin:!1})},bubble:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/adpage/item/adpacket/adpacket.js'});require("pages/adpage/item/adpacket/adpacket.js");$gwx41_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_1 || [];
function gz$gwx41_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'wrapper item_detail '],[[2,'?:'],[[2,'||'],[[7],[3,'showingSkuPanel']],[[7],[3,'couponListshow']]],[1,'overflow-hide'],[1,'']]])
Z([[7],[3,'jd_logo_show']])
Z([3,'8'])
Z([3,'wxappWi'])
Z([[6],[[7],[3,'itemDetail']],[3,'skuId']])
Z([1,false])
Z([3,'cover'])
Z([[2,'>'],[[6],[[7],[3,'coverImages']],[3,'length']],[1,0]])
Z([3,'onCoverChange'])
Z([3,'item-swiper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isvideoPlay']],[[2,'=='],[[7],[3,'video_status']],[1,0]]],[[7],[3,'mainVideo_url']]])
Z([3,'voice_icon'])
Z([[7],[3,'ismuted']])
Z([[2,'!'],[[7],[3,'ismuted']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'coverImages']],[3,'length']],[1,1]],[[7],[3,'video_dots']]])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'coverImages']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'coverIndex']],[1,0]]],[[2,'!'],[[7],[3,'video_dots']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isvideoPlay']]],[[2,'=='],[[7],[3,'video_status']],[1,0]]],[[7],[3,'mainVideo_url']]],[[2,'=='],[[7],[3,'coverIndex']],[1,0]]])
Z([[2,'!'],[[7],[3,'isvideoPlay']]])
Z([[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'detailItemType']],[1,1]],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,0]]],[[2,'!=='],[[7],[3,'promoteType']],[1,18]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'detailItemType']],[1,1]],[[2,'||'],[[2,'!=='],[[7],[3,'shopMemberLevel']],[1,0]],[[2,'==='],[[7],[3,'promoteType']],[1,18]]]])
Z([3,'price-info-promote__price'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'promoteType']],[1,14]],[[2,'!=='],[[7],[3,'shopMemberLevel']],[1,0]]])
Z([[2,'==='],[[7],[3,'promoteType']],[1,18]])
Z([[2,'==='],[[7],[3,'detailItemType']],[1,2]])
Z([3,'pingou-atmosphere'])
Z([3,'pingou-atmosphere__info-price'])
Z([[6],[[7],[3,'itemDetail']],[3,'pingou']])
Z([[6],[[7],[3,'itemDetail']],[3,'price']])
Z([[2,'&&'],[[7],[3,'formatTime']],[[2,'!'],[[7],[3,'isCShop']]]])
Z([3,'sku-main'])
Z([3,'info'])
Z([3,'title-area'])
Z([[6],[[7],[3,'itemDetail']],[3,'skuName']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[12],[[7],[3,'getConfig']],[[5],[[5],[[7],[3,'lpcfgMessage']]],[1,0]]],[[2,'>='],[[7],[3,'itemSales']],[1,500]]],[[2,'=='],[[7],[3,'itemSales_status']],[1,0]]],[[2,'==='],[[7],[3,'detailItemType']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[12],[[7],[3,'getConfig']],[[5],[[5],[[7],[3,'lpcfgMessage']]],[1,0]]],[[2,'>='],[[7],[3,'itemSales']],[1,500]]],[[2,'=='],[[7],[3,'itemSales_status']],[1,0]]],[[2,'==='],[[7],[3,'detailItemType']],[1,1]]])
Z([[2,'>='],[[7],[3,'itemSales']],[1,10000]])
Z([[7],[3,'hasCoupon']])
Z([3,'showCouponLIst'])
Z([3,'coupn_wrap'])
Z([[7],[3,'couponListShort']])
Z([[7],[3,'index']])
Z([3,'coupn_p1'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'isDiscount']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isDiscount']],[1,'1']])
Z([[7],[3,'couponListshow']])
Z([3,'closeCouponLIst'])
Z([3,'coupn_get_wrap'])
Z([3,'onStopPropagation'])
Z([3,'coupn_Tk'])
Z([[2,'>'],[[6],[[7],[3,'joinCoupons']],[3,'length']],[1,0]])
Z([3,'joincoupon'])
Z([[7],[3,'joinCoupons']])
Z(z[41])
Z([3,'getCoupon'])
Z([3,'coupon_item'])
Z(z[41])
Z([[7],[3,'couponLoading']])
Z([3,'coupn_m1'])
Z([[2,'<'],[[6],[[6],[[7],[3,'joincoupon']],[3,'discountItems']],[3,'length']],[1,2]])
Z([3,'coupn_Dis'])
Z([[2,'!=='],[[6],[[7],[3,'joincoupon']],[3,'isDiscount']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'joincoupon']],[3,'isDiscount']],[1,'1']])
Z([[2,'>='],[[6],[[6],[[7],[3,'joincoupon']],[3,'discountItems']],[3,'length']],[1,2]])
Z(z[59])
Z([[6],[[7],[3,'joincoupon']],[3,'highDiscount']])
Z([3,'coupn_m2'])
Z([[2,'!'],[[6],[[7],[3,'joincoupon']],[3,'rev']]])
Z([[6],[[7],[3,'joincoupon']],[3,'rev']])
Z([[2,'>'],[[6],[[7],[3,'useCoupons']],[3,'length']],[1,0]])
Z([3,'usecoupon'])
Z([[7],[3,'useCoupons']])
Z(z[41])
Z(z[58])
Z([[2,'<'],[[6],[[6],[[7],[3,'usecoupon']],[3,'discountItems']],[3,'length']],[1,2]])
Z(z[60])
Z([[2,'!=='],[[6],[[7],[3,'usecoupon']],[3,'isDiscount']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'usecoupon']],[3,'isDiscount']],[1,'1']])
Z([[2,'>='],[[6],[[6],[[7],[3,'usecoupon']],[3,'discountItems']],[3,'length']],[1,2]])
Z(z[74])
Z([[6],[[7],[3,'usecoupon']],[3,'highDiscount']])
Z([[2,'!'],[[7],[3,'isServiceSpecialStyle']]])
Z([3,'line3'])
Z([[6],[[7],[3,'itemDetail']],[3,'deliveryRule']])
Z([[6],[[7],[3,'itemDetail']],[3,'sendTip']])
Z([[6],[[7],[3,'itemDetail']],[3,'isCashDelivery']])
Z([[6],[[7],[3,'itemDetail']],[3,'show7t']])
Z(z[4])
Z([3,'detail-area'])
Z([[7],[3,'isServiceSpecialStyle']])
Z([3,'detail-area__content'])
Z([[7],[3,'detailInLoading']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'video_status']],[1,0]],[[7],[3,'infoVideo_url']]])
Z([[7],[3,'explanationExpanded']])
Z([[6],[[7],[3,'itemDetail']],[3,'venderId']])
Z([[6],[[7],[3,'itemDetail']],[3,'tips']])
Z([3,'bottom_op'])
Z([[2,'!'],[[6],[[7],[3,'itemDetail']],[3,'skuId']]])
Z([[2,'==='],[[7],[3,'detailItemType']],[1,1]])
Z(z[24])
Z([3,'bottom_op_btns'])
Z(z[28])
Z([[6],[[6],[[7],[3,'itemDetail']],[3,'pingou']],[3,'sPinGouPrice']])
Z([a,[3,'sku_panel__wrap sku_transision '],[[2,'?:'],[[7],[3,'showingSkuPanel']],[1,'show'],[1,'']]])
Z([3,'sku_panel__header_info'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'detailItemType']],[1,2]],[[2,'!'],[[7],[3,'isBuySpreate']]]])
Z(z[28])
Z([[2,'||'],[[2,'==='],[[7],[3,'detailItemType']],[1,1]],[[2,'&&'],[[2,'==='],[[7],[3,'detailItemType']],[1,2]],[[7],[3,'isBuySpreate']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemDetail']],[3,'price']],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,0]]],[[2,'!=='],[[7],[3,'promoteType']],[1,18]]])
Z([[2,'&&'],[[6],[[7],[3,'itemDetail']],[3,'price']],[[2,'||'],[[2,'!=='],[[7],[3,'shopMemberLevel']],[1,0]],[[2,'==='],[[7],[3,'promoteType']],[1,18]]]])
Z([3,'sku_panel__header_price'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'promoteType']],[1,14]],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,5001]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'promoteType']],[1,14]],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,5002]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'promoteType']],[1,14]],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,5003]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'promoteType']],[1,14]],[[2,'==='],[[7],[3,'shopMemberLevel']],[1,5004]]])
Z(z[23])
Z([[7],[3,'currentSelect']])
Z([[2,'!'],[[6],[[7],[3,'skuProps']],[3,'isUndefined']]])
Z([3,'sku_panel__content_selection'])
Z([3,'propIndex'])
Z([3,'skuProp'])
Z([[7],[3,'skuProps']])
Z([[2,'>='],[[6],[[6],[[7],[3,'skuProp']],[3,'values']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'skuProp']],[3,'values']])
Z([[7],[3,'item']])
Z([3,'sku_panel__content_tip'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'itemDetail']],[3,'stockNum']],[1,0]],[[2,'<'],[[6],[[7],[3,'itemDetail']],[3,'stockNum']],[1,6]]])
Z([[2,'>'],[[6],[[7],[3,'num']],[3,'limit']],[1,1]])
Z(z[95])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_1=true;
var x=['./pages/adpage/item/item.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_1_1()
var bO=e_[x[0]].i
var oP=_n('view')
_rz(z,oP,'class',0,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,1,e,s,gg)){xQ.wxVkey=1
}
var aZ=_mz(z,'Adpacket',['bussinessId',2,'identityName',1,'skuId',2,'useExp',3],[],e,s,gg)
_(oP,aZ)
var t1=_n('view')
_rz(z,t1,'class',6,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,7,e,s,gg)){e2.wxVkey=1
var o6=_mz(z,'swiper',['circular',-1,'bindchange',8,'class',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,10,e,s,gg)){f7.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',11,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,12,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(f7,c8)
}
f7.wxXCkey=1
_(e2,o6)
}
else{e2.wxVkey=2
}
var b3=_v()
_(t1,b3)
if(_oz(z,14,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,15,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(t1,x5)
if(_oz(z,16,e,s,gg)){x5.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
_(oP,t1)
var oR=_v()
_(oP,oR)
if(_oz(z,17,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,18,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oP,cT)
if(_oz(z,19,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oP,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',21,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,22,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,23,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(hU,cAB)
}
var oV=_v()
_(oP,oV)
if(_oz(z,24,e,s,gg)){oV.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',25,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',26,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,27,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,28,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(aDB,eFB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,29,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
_(oV,aDB)
}
var xIB=_n('view')
_rz(z,xIB,'class',30,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',31,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',32,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,33,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,34,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,35,e,s,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
if(_oz(z,36,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
aRB.wxXCkey=1
_(fKB,cOB)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,37,e,s,gg)){cLB.wxVkey=1
var eTB=_mz(z,'view',['bindtap',38,'class',1],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_n('view')
_rz(z,h1B,'class',42,oXB,xWB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,43,oXB,xWB,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,44,oXB,xWB,gg)){c3B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=2
_2z(z,40,oVB,e,s,gg,bUB,'item','index','{{ index }}')
_(cLB,eTB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,45,e,s,gg)){hMB.wxVkey=1
var o4B=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var l5B=_mz(z,'view',['catch:tap',48,'class',1],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,50,e,s,gg)){a6B.wxVkey=1
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_mz(z,'view',['bindtap',54,'class',1,'data-index',2],[],xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,57,xAC,o0B,gg)){hEC.wxVkey=1
}
var oFC=_n('view')
_rz(z,oFC,'class',58,xAC,o0B,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,59,xAC,o0B,gg)){cGC.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',60,xAC,o0B,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,61,xAC,o0B,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,62,xAC,o0B,gg)){bMC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(cGC,tKC)
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,63,xAC,o0B,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(oFC,lIC)
if(_oz(z,64,xAC,o0B,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oFC,aJC)
if(_oz(z,65,xAC,o0B,gg)){aJC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(cDC,oFC)
var oNC=_n('view')
_rz(z,oNC,'class',66,xAC,o0B,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,67,xAC,o0B,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,68,xAC,o0B,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(cDC,oNC)
hEC.wxXCkey=1
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,52,b9B,e,s,gg,e8B,'joincoupon','index','{{ index }}')
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,69,e,s,gg)){t7B.wxVkey=1
var fQC=_v()
_(t7B,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_n('view')
_rz(z,lWC,'class',73,oTC,hSC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,74,oTC,hSC,gg)){aXC.wxVkey=1
var o2C=_n('view')
_rz(z,o2C,'class',75,oTC,hSC,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,76,oTC,hSC,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,77,oTC,hSC,gg)){o4C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
_(aXC,o2C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,78,oTC,hSC,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,79,oTC,hSC,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(lWC,b1C)
if(_oz(z,80,oTC,hSC,gg)){b1C.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=2
_2z(z,71,cRC,e,s,gg,fQC,'usecoupon','index','{{ index }}')
}
a6B.wxXCkey=1
t7B.wxXCkey=1
_(o4B,l5B)
_(hMB,o4B)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,81,e,s,gg)){oNB.wxVkey=1
var f5C=_n('view')
_rz(z,f5C,'class',82,e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,83,e,s,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,84,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,85,e,s,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(f5C,c9C)
if(_oz(z,86,e,s,gg)){c9C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
_(oNB,f5C)
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,87,e,s,gg)){oJB.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',88,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,89,e,s,gg)){lAD.wxVkey=1
}
var aBD=_n('view')
_rz(z,aBD,'class',90,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,91,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,92,e,s,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(o0C,aBD)
lAD.wxXCkey=1
_(oJB,o0C)
}
oJB.wxXCkey=1
_(oP,xIB)
var cW=_v()
_(oP,cW)
if(_oz(z,93,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oP,oX)
if(_oz(z,94,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(oP,lY)
if(_oz(z,95,e,s,gg)){lY.wxVkey=1
}
var bED=_mz(z,'view',['class',96,'hidden',1],[],e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,98,e,s,gg)){oFD.wxVkey=1
}
else if(_oz(z,99,e,s,gg)){oFD.wxVkey=2
var xGD=_n('view')
_rz(z,xGD,'class',100,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,101,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,102,e,s,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(oFD,xGD)
}
oFD.wxXCkey=1
_(oP,bED)
var cJD=_n('view')
_rz(z,cJD,'class',103,e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',104,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,105,e,s,gg)){oND.wxVkey=1
var aPD=_v()
_(oND,aPD)
if(_oz(z,106,e,s,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,107,e,s,gg)){lOD.wxVkey=1
var tQD=_n('view')
var eRD=_v()
_(tQD,eRD)
if(_oz(z,108,e,s,gg)){eRD.wxVkey=1
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,109,e,s,gg)){bSD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',110,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,111,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,112,e,s,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(xUD,cXD)
if(_oz(z,113,e,s,gg)){cXD.wxVkey=1
}
var hYD=_v()
_(xUD,hYD)
if(_oz(z,114,e,s,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(xUD,oZD)
if(_oz(z,115,e,s,gg)){oZD.wxVkey=1
}
oVD.wxXCkey=1
fWD.wxXCkey=1
cXD.wxXCkey=1
hYD.wxXCkey=1
oZD.wxXCkey=1
_(bSD,xUD)
}
var oTD=_v()
_(tQD,oTD)
if(_oz(z,116,e,s,gg)){oTD.wxVkey=1
}
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
_(lOD,tQD)
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(cJD,cMD)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,117,e,s,gg)){hKD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',118,e,s,gg)
var o2D=_v()
_(c1D,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_v()
_(e6D,o8D)
if(_oz(z,122,t5D,a4D,gg)){o8D.wxVkey=1
var x9D=_v()
_(o8D,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_v()
_(hCE,cEE)
if(_oz(z,124,cBE,fAE,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
return hCE
}
x9D.wxXCkey=2
_2z(z,123,o0D,t5D,a4D,gg,x9D,'item','index','')
}
o8D.wxXCkey=1
return e6D
}
o2D.wxXCkey=2
_2z(z,121,l3D,e,s,gg,o2D,'skuProp','propIndex','')
var oFE=_n('view')
_rz(z,oFE,'class',125,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,126,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,127,e,s,gg)){aHE.wxVkey=1
}
lGE.wxXCkey=1
aHE.wxXCkey=1
_(c1D,oFE)
_(hKD,c1D)
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,128,e,s,gg)){oLD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
_(oP,cJD)
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(r,oP)
_ai(bO,x[1],e_,x[0],523,2)
var tIE=_v()
_(r,tIE)
var eJE=_oz(z,130,e,s,gg)
var bKE=_gd(x[0],eJE,e_,d_)
if(bKE){
var oLE=_1z(z,129,e,s,gg) || {}
var cur_globalf=gg.f
tIE.wxXCkey=3
bKE(oLE,oLE,tIE,gg)
gg.f=cur_globalf
}
else _w(eJE,x[0],524,14)
bO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/adpage/item/item.wxml'] = [$gwx41_XC_1, './pages/adpage/item/item.wxml'];else __wxAppCode__['pages/adpage/item/item.wxml'] = $gwx41_XC_1( './pages/adpage/item/item.wxml' );
	;__wxRoute = "pages/adpage/item/item";__wxRouteBegin = true;__wxAppCurrentFile__="pages/adpage/item/item.js";define("pages/adpage/item/item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function i(e){if(!(e=+e)||e<=0)return{whole:"暂无定价",int:"暂无定价",decimal:""};var t=e.toFixed(2),i=t.split(".");return{whole:t,int:i[0],decimal:(i[0].length<3?i[1]:i[1].replace(/0+$/,""))||""}}function a(e){if(e<=0)return{days:"00",hours:"00",minutes:"00",seconds:"00"};var t=Math.floor(e/86400),i=e-3600*t*24,a=("0"+Math.floor(i/3600)).slice(-2),o=i-3600*a,n=("0"+Math.floor(o/60)).slice(-2),r=o-60*n;return{days:t,hours:a,minutes:n,seconds:("0"+Math.floor(r)).slice(-2)}}var o=e(require("./item_api.js")),n=e(require("../../../common/fe_helper.js")),r=e(require("../../../common/toast/toast.js")),s=require("../../../bases/page.js"),u=e(require("../../../common/cookie-v2/cookie")),d=require("../../../api/Ptag/report_manager"),c=require("../../../api/Ptag/Ptag_utils.js"),l=require("../elk.js"),h=require("../../../common/logger.js"),p=require("../../../common/fe_report/speed.js"),m=e(require("../../../common/login/login.js")),g=new h.Logger("简易商详 adpage/item/item "),f={BUY_JUMP:"7438.2.1",CUSTOM_SERVICE_CLICK:"7438.2.2",BUY_NOW_CLICK:"7438.2.3",MAIN_VIDEO_START:"7438.2.4",INFO_VIDEO_START:"7438.2.5",VENDER_JUMP:"7438.2.6",COUPONCLN_CLICK:"7438.2.7",COUPONITEM_CLICK:"7438.2.8"},v="wxapp_wi_"+"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)}),I=new l.ElkReport({project:"wxapp_wi",reportid:v}),w=getApp(),k=200,x={data:{marqueeBannerData:[],itemDetail:{},itemSales:0,itemSales_show:"",coverImages:[],coverIndex:0,detailImages:[],promoteType:0,promotePrice:0,promotePrice_int:0,promotePrice_float:0,shopMemberLevel:0,currentSelect:"",skuProps:{isUndefined:!0},topIcon:"",addressId:"19_1607_3155_0",lpcfgMessage:"ffffffff",currentProps:Object.create(null),num:{value:1,limit:1,subEnabled:!1,addEnabled:!0},firstScreenMsg:{name:"",price:"",sku:"",cover:""},pricePart:{whole:"",int:"",decimal:""},marketPrice:"",detailInLoading:!0,isServiceSpecialStyle:!1,showingSkuPanel:!1,skuLoading:!0,couponLoading:!1,explanationExpanded:!1,withSticky:!1,marqueeFixed:!1,marqueeNowTime:0,orders:[],detailItemType:0,isCShop:!1,isBuySpreate:!0,isvideoPlay:!1,ismuted:!0,video_dots:!0,mainVideo_url:"",infoVideo_url:"",video_status:-1,couponRisk:!1,joinCoupons:[],useCoupons:[],couponListShort:[],couponListshow:!1,hasCoupon:!1,reportid:"",jd_logo_show:!0},onLoad:function(e){var t=this;if(setTimeout(function(){t.setData({jd_logo_show:!1})},5e3),I.elkreport({type:"pv"}),this._pageLoadTime=this._speed&&this._speed.initTime||Date.now(),wx&&wx.hideShareMenu&&wx.hideShareMenu(),this.manualReportPV=!0,this.goBuy=n.throttle(this.goBuy,1e3),this.previewImage=n.throttle(this.previewImage,1e3),this.changeSku=n.throttle(this.changeSku,500),1==+e.altservice&&this.setData({isServiceSpecialStyle:!0}),k=200,this.setData({pageObj:e}),e.sku){var a={isPop:e.sku.length>=10};e.name&&(a.skuName=n.decode(e.name));var o=this.data.pricePart;e.price&&(a.price=e.price,o=i(+e.price));var s=[];e.cover&&(this.passedHeadImage=n.decode(e.cover),s.push(this.passedHeadImage)),this.setData({pricePart:o,coverImages:s,neverBack:e.neverBack||"",itemDetail:a,"num.value":e.num?+e.num:1,firstScreenMsg:e,topIcon:"https://static-alias-1.360buyimg.com/jzt/sf/item/wi/top/0"+e.sku.substr(-1)+".png"},function(){e.name&&e.price&&e.cover&&e.sku&&wx.showShareMenu({withShareTicket:!0})}),this.imageSizeInfo={},m.getLoginPromise().then(function(i){0==i&&(console.log("wi login success!!!"),t.render(e.sku,!1,!0,e.key))}).catch(function(i){console.warn("wi login fail!!!"),t.render(e.sku,!1,!0,e.key)})}else r.show({icon:r.ICON.WARNING,content:"参数错误",page:this});e.lpcfg&&this.setData({lpcfgMessage:e.lpcfg}),this.setData({reportid:"wi_wxapp_"+(new Date).getTime()+"_"+this.getuid()})},getuid:function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)})},headImageLoaded:function(e){if(!this.isSwitchingSku){var t=this.passedHeadImage&&e.target.dataset.src===this.passedHeadImage?11:12;this.loadSpeedReport(t)}},onCoverChange:function(e){this.setData({coverIndex:e.detail.current}),0==e.detail.current?wx.createVideoContext("mainvedio",this).play():wx.createVideoContext("mainvedio",this).pause()},loadSpeedReport:function(e){void 0!==e&&p.Speed.reportAlone(1132,t({},"s"+e,Date.now()-this._pageLoadTime))},previewImage:function(e){var t=e.target.dataset.src;t&&wx.previewImage({urls:[t]})},loadVideoErr:function(e){this.setData({isvideoErr:!0})},videoEnd:function(e){this.setData({isvideoPlay:!1,video_dots:!0})},videoShow:function(e){this.setData({isvideoPlay:!0,mainVideo_duration:this.data.mainVideo_duration_save,video_curr:this.getVideoTime(this.data.mainVideo_duration_save)}),c.PtagUtils.addPtag(f.MAIN_VIDEO_START),I.elkreport({id:"主图视频"})},videoPlay:function(e){this.setData({isvideoPlay:!0,video_dots:!1})},mutedChange:function(e){this.setData({ismuted:!this.data.ismuted})},update_time:function(e){this.setData({video_curr:this.getVideoTime(e.detail.duration-e.detail.currentTime)})},infoVideoClick:function(e){c.PtagUtils.addPtag(f.INFO_VIDEO_START),I.elkreport({id:"详情视频"})},reportPV:function(e){var t=this.data.itemDetail,i=t.skuId,a=t.venderId;if(i){var o={isItem:!0,sku_id:i,vender_id:a,switching_sku:e?"1":"0",version:w.version?w.version:"unknown",detailItemType:this.data.detailItemType};e&&d.ReportManager.setChangeRef(!0),d.ReportManager.setCurrentPageAndAddPv("http://wq.jd.com/wxapp/pages/adpage/item/item",o)}},onShareAppMessage:function(){var e=this.data.firstScreenMsg,t=e.name,i=e.price,a=e.sku,o=e.cover;return{title:"￥"+i+" | "+t,path:"/pages/adpage/item/item?"+n.querystring({sku:a,name:t,price:i,cover:o})}},render:function(e,t,a,r){var s=this;wx.showNavigationBarLoading(),this.setData({video_status:-1,isvideoPlay:!1,ismuted:!0}),o.initItem({sku:e,areaid:this.data.addressId}).then(function(e){if(e.huanSku)return s.render(e.huanSku,!1,!1,r),void(a&&wx.showModal({title:"",content:"由于您地址的变更，已为您切换为在该地址售卖的同款商品，请关注",showCancel:!1,confirmText:"知道了",confirmColor:"#E93B3D"}));e.pingou&&e.pingou.sPinGouPrice?s.setData({detailItemType:2}):s.setData({detailItemType:1}),s.isSwitchingSku=!a,a||I.elkreport({id:"切换SKU",sku:e.skuId});var t=n.getImg(e.headImage,750).replace("img/","n1/");if(e.needRedirectToWQ){var u={name:e.skuName,price:e.price,cover:t,sku:e.skuId};return g.log("跳转至WQ商详：",u),void s.$goto("/pages/item/detail/detail",u,"redirectTo")}s.countDownTimer&&clearInterval(s.countDownTimer),e.pingou&&s.countDown(e.pingou),s.speedMark(4),e.images=e.images.map(function(e){return n.getImg(e,750).replace("img/","n1/")});var d=s.data.firstScreenMsg;d.sku=e.skuId,d.name=e.skuName,d.price=e.price;var c=+e.marketPrice>+e.price?e.marketPrice:"";if(c){var l=i(c),h=l.decimal?"."+l.decimal:"";c=l.int+h}if(s.setData({marketPrice:c,coverImages:e.images,pricePart:i(+e.price),itemDetail:e,firstScreenMsg:d,skuLoading:!1},function(){wx.showShareMenu({withShareTicket:!0})}),s.reportPV(s.isSwitchingSku),e.spAttr.LowestBuy){var p=parseInt(e.spAttr.LowestBuy)||1;s.setData({"num.value":p,"num.limit":p})}else s.setData({"num.value":1,"num.limit":1});a&&s.setData({currentProps:Object.assign({},e.currentProps)},function(){s.speedMark(5).speedReport()}),s.setData({isOnlySku:e.isOnlySku}),s.calcSkuForEachProp(e.props),s.updateCurrentSelect(),o.getDetailInfo(e.skuId,e.skuType,e.descriptionId).then(function(e){if(!e||!e.length)throw new Error("无图片");g.log("图片详情列表：",e),s.setData({detailImages:s.dealDetailImage(e),detailInLoading:!1})}).catch(function(t){s.setData({detailImages:s.dealDetailImage(e.images),detailInLoading:!1})}),o.getCouponList(e.skuId,0,9,v).then(function(e){var t=e.data.joinCoupons,i=e.data.useCoupons,a=[],o=e.data.pin,n=t;(n=n.concat(i)).map(function(e){a.length<3&&a.push(e)}),s.setData({joinCoupons:t,useCoupons:i,hasCoupon:(t.length>0||i.length>0)&&o,couponListShort:a})}).catch(function(e){}),o.getpromoteinfo({venderId:e.venderId.toString()||"",mqBannerSize:20,skuIds:[e.skuId],strategy:135,areaCode:[19,1607,3155,0],clientType:9}).then(function(e){console.log("getbanner",e),s.setData({promoteType:e.skuInfo[0].promoteType,promotePrice:e.skuInfo[0].promotePrice,promotePrice_int:Math.floor(e.skuInfo[0].promotePrice/100),promotePrice_float:e.skuInfo[0].promotePrice%100,shopMemberLevel:e.skuInfo[0].shopMemberLevel});var t=0,i=1,a=e.marqueeBanner||[];try{t=e.skuInfo[0].salesNum,i=0}catch(e){console.log(e)}s.setData({marqueeBannerData:a}),s.isSwitchingSku||s.initOrderMarquee(),s.setData({itemSales:t,itemSales_status:i}),t>=500&&(t<1e3?s.setData({itemSales_show:100*Math.floor(t/100)}):t>=1e3&&t<1e4?s.setData({itemSales_show:1e3*Math.floor(t/1e3)}):t>=1e4&&t<1e5?s.setData({itemSales_show:Math.floor(t/1e4)+"."+Math.floor((t-1e4*Math.floor(t/1e4))/1e3)}):t>=1e5&&t<99e4?s.setData({itemSales_show:Math.floor(t/1e4)}):t>=99e4&&s.setData({itemSales_show:99}))}),o.getVideo(e.skuId).then(function(e){s.setData({mainVideo_url:e.mainVideo.videoUrl,mainVideo_duration:e.mainVideo.duration,mainVideo_duration_save:e.mainVideo.duration,infoVideo_url:e.infoVideo.videoUrl,infoVideo_duration:e.infoVideo.duration,video_status:e.errCode})}).catch(function(e){s.setData({video_status:-1})})}).catch(function(t){s.$goto("/pages/item/detail/detail",{sku:e},"redirectTo")}).then(function(){wx.hideNavigationBarLoading()})},getVideoTime:function(e){var t=parseInt(e),i=0;if(t>=60&&(i=parseInt(t/60),t=parseInt(t%60),i>=60))return!1;var a=(t<10?"0":"")+t;return i>=0&&(a=(i<10?"0":"")+parseInt(i)+":"+a),a},dealDetailImage:function(e){var t=this;return e.map(function(e){var i=t.helper.getImg(e),a=t.imageSizeInfo[i]||{};return{url:i,width:a.width?a.width+"rpx":0,height:a.height?a.height+"rpx":0}})},imageDidLoad:function(e){var i=e.target.dataset,a=i.index,o=i.src,n=e.detail,r=n.width,s=n.height;if(r>400){var u;this.imageSizeInfo[o]={width:750,height:Math.round(750*s/r)},this.setData((u={},t(u,"detailImages["+a+"].url",o),t(u,"detailImages["+a+"].width",this.imageSizeInfo[o].width+"rpx"),t(u,"detailImages["+a+"].height",this.imageSizeInfo[o].height+"rpx"),u))}},calcSkuForEachProp:function(e){var i=this,a=this.data.skuProps.isUndefined?e:this.data.skuProps;if(!this.data.isOnlySku){for(var o in a)!function(e){var o=[],n=a[e];n.values.forEach(function(a){var n=Object.assign({},i.data.currentProps,t({},e,a)),r=i.getSpecifySku(n);o.push(r.join("|"))}),n.sku=o}(o)}this.setData({skuProps:a})},getMissingProp:function(){var e=this.data.currentProps,t=[];for(var i in e)e[i]||t.push(i);return t},getSpecifySku:function(e){return this.data.itemDetail.propList.map(function(t){var i=!0;for(var a in e)if(e[a]&&t[a]!==e[a]){i=!1;break}if(i)return t.skuId}).filter(function(e){return e})},updateCurrentSelect:function(){var e="",t=this.data.currentProps;for(var i in t)e+=t[i]?t[i]+"，":"";this.setData({currentSelect:e})},changeSku:function(e){var i=this,a=e.currentTarget.dataset,o=a.propIndex,n=a.sku,r=a.value;n&&(r===this.data.currentProps[o]?this.setData(t({},"currentProps."+o,"")):this.setData(t({},"currentProps."+o,r)),this.calcSkuForEachProp(),this.updateCurrentSelect(),1===n.split("|").length&&0===this.getMissingProp().length&&n!=this.data.itemDetail.skuId&&(this.setData({skuLoading:!0}),m.getLoginPromise().then(function(e){0==e&&(console.log("wi login success!!!"),i.render(n,!1,!1))}).catch(function(e){console.warn("wi login fail!!!"),i.render(n,!1,!1)})))},add:function(){this.doUpdateNum(+this.data.num.value+1)},sub:function(){this.doUpdateNum(+this.data.num.value-1)},updateNum:function(e){this.doUpdateNum(parseInt(e.detail.value)||1,!0)},doUpdateNum:function(e,t){this.data.itemDetail.stockNum;var i=k,a=this.data.num.limit,o="";e<a?(e=a,a>1&&(o="该商品最少需购买"+a+"件")):e>i&&(e=i,o=i===k?"单款最多可买"+k+"件":"该商品最多可购买"+i+"件"),o&&t&&r.show({icon:r.ICON.WARNING,content:o,page:this}),I.elkreport({id:"更新购买数量"}),this.setData({"num.value":"number"==typeof this.data.num.value?e:+e,"num.subEnabled":e>a,"num.addEnabled":e<i})},countDown:function(e){e.dwLeftTime&&e.dwLeftTime>2592e3&&this.setData({isCShop:!0}),this.countDownTimer=setInterval(this.doScroll.bind(this,e),1e3)},doScroll:function(e){var t=e.oRecmTuanInfo;e.dwLeftTime--;var i=a(e.dwLeftTime);e.dwLeftTime>0&&(i.days=("0"+(e.dwLeftTime<=0?0:Math.floor(e.dwLeftTime/86400))).slice(-2));var o=t.vRecmTuanList;if(o.length){var n=!0,r=!1,s=void 0;try{for(var u,d=o[Symbol.iterator]();!(n=(u=d.next()).done);n=!0){var c=u.value;c.dwTuanLeftTime--,c.dwTuanLeftTime>0&&(c.formatTime=a(c.dwTuanLeftTime)),c.leftCount=Number(e.dwMemberCount)-Number(c.dwTuanRealSize);var l=c.sTuanDetailUrl.split("?")[1];c.detailUrl="/pages/pingou/detail/index?"+l}}catch(e){r=!0,s=e}finally{try{!n&&d.return&&d.return()}finally{if(r)throw s}}}this.setData({formatTime:i,tuanInfoList:o})},checkSku:function(){var e=this.getMissingProp();if(0!==e.length){var t=[],i=!0,a=!1,o=void 0;try{for(var n,s=e[Symbol.iterator]();!(i=(n=s.next()).done);i=!0){var u=n.value;t.push(this.data.skuProps[u].text.replace("选择",""))}}catch(e){a=!0,o=e}finally{try{!i&&s.return&&s.return()}finally{if(a)throw o}}return r.show({icon:r.ICON.WARNING,content:"请选择`"+t.join("/")+"`",page:this}),!1}return!0},buy:function(){var e=this,t=this.data.itemDetail.canBuy,i=this.data.isOnlySku;c.PtagUtils.addPtag(f.BUY_NOW_CLICK),I.elkreport({id:"立即购买"}),t&&(i?this.goBuy():wx&&wx.createSelectorQuery&&wx.createSelectorQuery().selectViewport().scrollOffset(function(t){e.lastScrollTop=t.scrollTop,e.setData({showingSkuPanel:!0})}).exec())},showCouponLIst:function(){c.PtagUtils.addPtag(f.COUPONCLN_CLICK),I.elkreport({id:"通用优惠券栏点击"}),this.setData({couponListshow:!0})},closeCouponLIst:function(){this.setData({couponListshow:!1})},getCoupon:function(e){var t=this,i=e.currentTarget.dataset.index,a=this.data.joinCoupons[i];this.data.couponLoading||(this.data.couponRisk?r.show({icon:r.ICON.WARNING,content:"晚来一步，优惠券飞走了~",duration:2e3,page:this}):a.rev?r.show({icon:r.ICON.WARNING,content:"您已领取过该优惠券，请勿重复领取",page:this}):(c.PtagUtils.addPtag(f.COUPONITEM_CLICK),I.elkreport({id:"通用优惠券领券点击"}),this.setData({couponLoading:!0}),o.receiveCoupon(a,this.data.pageObj,v).then(function(e){if(t.setData({couponLoading:!1}),"0"==e.errCode){var a=t.data.joinCoupons;a[i].rev=!0,t.setData({joinCoupons:a}),r.show({icon:r.ICON.SUCCESS,content:"领取成功！感谢您的参与，祝您购物愉快~",duration:2e3,page:t})}else"1111"==e.errCode&&t.setData({couponRisk:!0}),r.show({icon:r.ICON.WARNING,content:"晚来一步，优惠券飞走了~",duration:2e3,page:t})}).catch(function(e){g.log("通用优惠券领取异常：",e),t.setData({couponLoading:!1})})))},buySeparate:function(){this.setData({isBuySpreate:!0}),this.buy()},buyTuan:function(){this.setData({isBuySpreate:!1}),this.buy()},goBuy:function(){var e=this;if(!this.data.skuLoading){c.PtagUtils.addPtag(f.BUY_JUMP),I.elkreport({id:"跳转标准结算"});var t=this.data.itemDetail,i=t.canBuy,a=t.spAttr;if(i&&this.checkSku()){var r=this.data.itemDetail.pingou,s={sku:this.data.itemDetail.skuId,num:this.data.num.value};r&&!this.data.isBuySpreate?o.getpingoupayinfo(this.data.itemDetail.skuId,4).then(function(t){if(1001==+t.errCode)s={activeid:n.getUrlParam("activeid",r.oRecmTuanInfo.vRecmTuanList[0].sTuanDetailUrl),sku:e.data.itemDetail.skuId,num:e.data.num.value,bizkey:"pingou",bizval:r.sBizValue,member:r.dwMemberCount};else{var i=e.data.itemDetail.skuId,o=e.data.num.value;s={commlist:[i,"",o,i,"1,0,0"].join(","),bizkey:t.data.bizKey,bizval:t.data.bizValue,activeid:t.data.activeId}}a&&1==a.isXnzt&&(s.type=3),g.log("跳转至支付页面",s),e.$goto("/pages/pay/index/index",s)}):(a&&1==a.isXnzt&&(s.type=3),g.log("跳转至支付页面",s),this.$goto("/pages/pay/index/index",s))}}},gotoPingouRule:function(){this.$goto("/pages/adpage/rule/index")},gotoPingouDetail:function(e){var t=e.currentTarget.dataset.url;g.log("跳转至去参团页面",t),this.$goto(t,"navigateTo")},hideSkuPanel:function(){var e=this;this.setData({showingSkuPanel:!1},function(){e.lastScrollTop&&(wx.pageScrollTo({scrollTop:e.lastScrollTop,duration:0}),e.lastScrollTop=0)})},gotoCS:function(){c.PtagUtils.addPtag(f.CUSTOM_SERVICE_CLICK),I.elkreport({id:"客服点击"});var e=u.getCookie("wq_uin"),t=this.data.itemDetail.skuId;this.$goto("/pages/h5/index",{url:"https://wi.jd.com/fcgi-bin/item_chat?sku="+t+"&pin=uin_"+e})},gotoVender:function(e){var t=e.currentTarget.dataset,i=t.venderid;t.shopid;c.PtagUtils.addPtag(f.VENDER_JUMP),I.elkreport({id:"资质入口点击"}),this.$goto("/pages/h5/index",{url:"https://shop.m.jd.com/shop/home?venderId="+i})},toggleExplanation:function(){this.setData({explanationExpanded:!this.data.explanationExpanded})},preventEvent:function(){return!1},initOrderMarquee:function(){var e=this,t=this.data.marqueeBannerData;this.data.itemDetail.isPop&&(t.length<5||t.length<5||(this.setData({orders:t.slice(0,20),withSticky:void 0!==w.systemInfo.platform&&"android"!==w.systemInfo.platform,marqueeNowTime:Date.now()}),this.marqueeTimer&&clearInterval(this.marqueeTimer),this.marqueeTimer=setInterval(function(){e.setData({marqueeNowTime:Date.now()})},6e4)))},onShow:function(){this.skuLoading||this.initOrderMarquee(),wx.hideHomeButton&&wx.hideHomeButton()},onHide:function(){this.marqueeTimer&&clearInterval(this.marqueeTimer)},onUnload:function(){this.marqueeTimer&&clearInterval(this.marqueeTimer),this.countDownTimer&&clearInterval(this.countDownTimer)},onPageScroll:function(e){if(!(!this.data.itemDetail.isPop||this.data.withSticky||this.data.orders.length<5)){var t=this.data.marqueeFixed,i=w.systemInfo.screenWidth||375;e.scrollTop>i&&!t?this.setData({marqueeFixed:!0}):e.scrollTop<=i&&t&&this.setData({marqueeFixed:!1})}}};void 0!==w.systemInfo.platform&&"android"!==w.systemInfo.platform&&delete x.onPageScroll,new s.JDPage(x);
},{isPage:true,isComponent:true,currentFile:'pages/adpage/item/item.js'});require("pages/adpage/item/item.js");