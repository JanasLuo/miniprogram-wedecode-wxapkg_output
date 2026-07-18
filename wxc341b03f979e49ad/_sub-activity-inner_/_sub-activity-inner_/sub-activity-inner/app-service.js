var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-activity-inner/common-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/common/components/empty/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/common/components/popup/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/common/components/red-coupon/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-comer-new/index.json'] = {"navigationBarTitleText":"新人专享价","navigationBarTextStyle":"black","usingComponents":{"poi-list":"../../new_components/poi-list/poi-list","new-comer-coupon":"../../components/new-user-red-packet/index","location":"../../components/location/location","coupon-new-user":"../../components/new-user-discount/index","lx-expose":"../../components/lx-expose/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"navigationStyle":"custom","onReachBottomDistance":0};
		__wxAppCode__['sub-activity-inner/new-comer/index.json'] = {"navigationBarTitleText":"新人专享价","navigationBarTextStyle":"black","usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"navigationStyle":"custom","onReachBottomDistance":0};
		__wxAppCode__['sub-activity-inner/new-landing/coupon-tip/index.json'] = {"component":true,"usingComponents":{"red-coupon":"../../common/components/red-coupon/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-landing/index.json'] = {"navigationBarTitleText":"美团外卖生鲜超市鲜花30分钟到家","navigationStyle":"custom","navigationBarBackgroundColor":"#FFFFFF","usingComponents":{"product-recommend":"../shopping-packet/components/product-recommend/index","nav-bar":"../../components/nav-bar/index","empty":"../common/components/empty/index","coupon-tip":"./coupon-tip/index","suprise":"./suprise/index","lx-expose":"../../components/lx-expose/index","discount-info":"../../components/discount-info/discount-info","unify-price":"../../components/unify-price/unify-price","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-landing/suprise/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/collection_award/index.json'] = {"navigationStyle":"custom","disableScroll":true,"usingComponents":{"nav-bar":"../../../components/nav-bar/index","award-item":"../components/award-item/index","common-dialog":"../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","act-over":"../act-over/index","qrcode-module":"../qrcode-module/index","rule-dialog":"../rule-dialog/index","scroll-number":"./scroll-number/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/act-over/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/animation-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/award-item/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/bitc-image/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/qrcode-module/index.json'] = {"component":true,"usingComponents":{"toast":"../../../../components/toast/toast","modal":"../../../../components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/rule-dialog/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.json'] = {"component":true,"usingComponents":{"tabs":"../../../../components/tabs/index","wm-sticky":"../../../../components/wm-sticky/index","lx-event":"../../../../components/lx-expose/index","new-loading":"../../../../components/new-loading/index","no-poi-goods-card":"../no-poi-goods-card/index","lazyload-image":"../../../../components/lazyload-image/lazyload-image","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/components/task-module/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/index/index.json'] = {"navigationBarTitleText":"","backgroundColor":"#f5f5f5","navigationStyle":"custom","usingComponents":{"nav-bar":"../../../components/nav-bar/index","location":"../../../components/location/location","act-info":"../components/act-info/index","act-over":"../components/act-over/index","bitc-image":"../components/bitc-image/index","common-dialog":"../../common-dialog/index","suprise-coupon-dialog":"../components/suprise-coupon-dialog/index","invite-over-time-dialog":"../components/invite-over-time-dialog/index","activity-float":"../../../components/activity-float/index","rule-dialog":"../components/rule-dialog/index","share-goods-poi-list":"../components/share-goods-poi-list/index","async-pop-group-a-dialog":"../../../sub-async-components-package/async-components/pop-group-a-dialog/index","async-pop-group-a-face2face":"../../../sub-async-components-package/async-components/pop-group-a-face2face/index","async-pop-group-a-poster":"../../../sub-async-components-package/async-components/pop-group-a-poster/index","async-share-canvas-2":"../../../sub-async-components-package/async-components/share-canvas-2/index","task-module":"../components/task-module/index","animation-dialog":"../components/animation-dialog/index","find-entrance-layer":"../components/find-entrance-layer/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"async-pop-group-a-dialog":"view","async-pop-group-a-face2face":"view","async-pop-group-a-poster":"view","async-share-canvas-2":"view"}};
		__wxAppCode__['sub-activity-inner/new-user-coupon/my-wallet/index.json'] = {"navigationStyle":"custom","disableScroll":true,"usingComponents":{"nav-bar":"../../../components/nav-bar/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/select-poi/index.json'] = {"navigationStyle":"custom","backgroundColor":"#F5F5F5","usingComponents":{"nav-bar":"../../components/nav-bar/index","lazyload-image":"../../components/lazyload-image/lazyload-image","lx-event":"../../components/lx-expose/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/shopping-cash/index/index.json'] = {"navigationBarTitleText":"拼手气领现金红包","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#f5f5f5","enablePullDownRefresh":false,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/shopping-packet/components/product-recommend/index.json'] = {"component":true,"usingComponents":{"poi-list-activity":"../../../../new_components/poi-list-activity/poi-list","midas-simple":"../../../../components/midas-simple/index","lazyload-image":"../../../../components/lazyload-image/lazyload-image","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/collection_award/coupon/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/collection_award/index.json'] = {"navigationBarTitleText":"活动记录","navigationBarTextStyle":"black","usingComponents":{"coupon":"./coupon/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/act-info/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/button-action/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/coupon-animation/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","toast":"../../../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/guide-share-pop/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/money-out/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/packet-header/index.json'] = {"component":true,"usingComponents":{"red-coupon":"../../../common/components/red-coupon/index","common-dialog":"../../../common-dialog/index","explosives-products-pannel":"../explosives-products-pannel/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/packet-main/index.json'] = {"component":true,"usingComponents":{"red-coupon":"../../../common/components/red-coupon/index","act-info":"../act-info/index","button-action":"../button-action/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/red-packet-float/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.json'] = {"component":true,"usingComponents":{"popup":"../../../common/components/popup/index","toast":"../../../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/components/surprised-coupon/index.json'] = {"component":true,"usingComponents":{"common-dialog":"../../../common-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/exchange/index.json'] = {"navigationBarTitleText":"我的账户","navigationBarTextStyle":"black","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"money-out":"../components/money-out/index","popup":"../../common/components/popup/index","rule-popup":"../components/rule-popup/index","nav-bar":"../../../components/nav-bar/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-activity-inner/spell-lucky/index/index.json'] = {"navigationBarTitleText":"拼手气领现金红包","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#f5f5f5","enablePullDownRefresh":false,"usingComponents":{"packet-header":"../components/packet-header/index","packet-main":"../components/packet-main/index","surprised-coupon":"../components/surprised-coupon/index","coupon-animation":"../components/coupon-animation/index","empty":"../../common/components/empty/index","nav-bar":"../../../components/nav-bar/index","fission-pop":"../components/fission-pop/index","fission-pop-dynamic":"../components/fission-pop-dynamic/index","guide-share-pop":"../components/guide-share-pop/index","explosives-products-dialog":"../components/explosives-products-dialog/index","red-packet-float":"../components/red-packet-float/index","suprise-coupon-dialog":"../components/suprise-coupon-dialog/index","resource-niche-dialog":"../components/resource-niche-dialog/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./sub-activity-inner/common/base-template.wxml"]=["./sub-activity-inner/common/base-component/action-sheet.wxml","./sub-activity-inner/common/base-component/alert.wxml","./sub-activity-inner/common/base-component/confirm.wxml","./sub-activity-inner/common/base-component/skyline-error.wxml","./sub-activity-inner/common/base-component/skyline-loading.wxml","./sub-activity-inner/common/base-component/skyline-sp-error.wxml","./sub-activity-inner/common/base-component/toast.wxml",];__WXML_DEP__["./sub-activity-inner/new-comer-new/index.wxml"]=["./pages/base-template.wxml","./sub-activity-inner/new-comer-new/template/product-item.wxml","./sub-activity-inner/new-comer-new/template/skeleton.wxml",];__WXML_DEP__["./sub-activity-inner/new-landing/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/new-user-coupon/collection_award/index.wxml"]=["./sub-activity-inner/common/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml"]=["./pages/base-component/alert.wxml","./pages/base-component/confirm.wxml","./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-activity-inner/new-user-coupon/index/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/new-user-coupon/my-wallet/index.wxml"]=["./sub-activity-inner/common/base-template.wxml","./sub-activity-inner/common/page-loading/index.wxml",];__WXML_DEP__["./sub-activity-inner/select-poi/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/spell-lucky/collection_award/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-activity-inner/spell-lucky/components/rule-popup/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-activity-inner/spell-lucky/exchange/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./sub-activity-inner/spell-lucky/index/index.wxml"]=["./components/page-loading/index.wxml","./pages/base-template.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5 || [];
function gz$gwx5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_1
__WXML_GLOBAL__.ops_cached.$gwx5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickBaseActionSheet'])
Z([[6],[[7],[3,'actionSheet']],[3,'itemList']])
Z([[6],[[7],[3,'actionSheet']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_1
}
function gz$gwx5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_2)return __WXML_GLOBAL__.ops_cached.$gwx5_2
__WXML_GLOBAL__.ops_cached.$gwx5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickBaseComponent'])
Z([[6],[[7],[3,'alert']],[3,'message']])
Z([[6],[[7],[3,'alert']],[3,'messagelist']])
Z([[6],[[7],[3,'alert']],[3,'show']])
Z([[6],[[7],[3,'alert']],[3,'textCancel']])
Z([[6],[[7],[3,'alert']],[3,'textOK']])
Z([[6],[[7],[3,'alert']],[3,'title']])
Z([[6],[[7],[3,'alert']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_2);return __WXML_GLOBAL__.ops_cached.$gwx5_2
}
function gz$gwx5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_3)return __WXML_GLOBAL__.ops_cached.$gwx5_3
__WXML_GLOBAL__.ops_cached.$gwx5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickBaseComponent'])
Z([3,'onClickCloseButton'])
Z([[6],[[7],[3,'confirm']],[3,'message']])
Z([[6],[[7],[3,'confirm']],[3,'show']])
Z([[6],[[7],[3,'confirm']],[3,'showCloseButton']])
Z([[6],[[7],[3,'confirm']],[3,'textCancel']])
Z([[6],[[7],[3,'confirm']],[3,'textOK']])
Z([[6],[[7],[3,'confirm']],[3,'title']])
Z([[6],[[7],[3,'confirm']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_3);return __WXML_GLOBAL__.ops_cached.$gwx5_3
}
function gz$gwx5_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_4)return __WXML_GLOBAL__.ops_cached.$gwx5_4
__WXML_GLOBAL__.ops_cached.$gwx5_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'error']],[3,'bgColor']])
Z([3,'onClickBaseComponent'])
Z([[6],[[7],[3,'error']],[3,'countDown']])
Z([[6],[[7],[3,'error']],[3,'img']])
Z([[6],[[7],[3,'error']],[3,'isInner']])
Z([[6],[[7],[3,'error']],[3,'message']])
Z([[6],[[7],[3,'error']],[3,'messageList']])
Z([[6],[[7],[3,'error']],[3,'show']])
Z([[6],[[7],[3,'error']],[3,'textOK']])
Z([[6],[[7],[3,'error']],[3,'type']])
Z([[6],[[7],[3,'error']],[3,'zindex']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_4);return __WXML_GLOBAL__.ops_cached.$gwx5_4
}
function gz$gwx5_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_5)return __WXML_GLOBAL__.ops_cached.$gwx5_5
__WXML_GLOBAL__.ops_cached.$gwx5_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'loading']],[3,'catchTouchMove']])
Z([[6],[[7],[3,'loading']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_5);return __WXML_GLOBAL__.ops_cached.$gwx5_5
}
function gz$gwx5_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_6)return __WXML_GLOBAL__.ops_cached.$gwx5_6
__WXML_GLOBAL__.ops_cached.$gwx5_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickBaseComponent'])
Z([[6],[[7],[3,'spError']],[3,'customerIp']])
Z([[6],[[7],[3,'spError']],[3,'isInner']])
Z([[6],[[7],[3,'spError']],[3,'message']])
Z([[6],[[7],[3,'spError']],[3,'show']])
Z([[6],[[7],[3,'spError']],[3,'textOK']])
Z([[6],[[7],[3,'spError']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_6);return __WXML_GLOBAL__.ops_cached.$gwx5_6
}
function gz$gwx5_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_7)return __WXML_GLOBAL__.ops_cached.$gwx5_7
__WXML_GLOBAL__.ops_cached.$gwx5_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onToastHide'])
Z([[6],[[7],[3,'toast']],[3,'className']])
Z([[6],[[7],[3,'toast']],[3,'duration']])
Z([[6],[[7],[3,'toast']],[3,'message']])
Z([[6],[[7],[3,'toast']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_7);return __WXML_GLOBAL__.ops_cached.$gwx5_7
}
function gz$gwx5_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_8)return __WXML_GLOBAL__.ops_cached.$gwx5_8
__WXML_GLOBAL__.ops_cached.$gwx5_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_8);return __WXML_GLOBAL__.ops_cached.$gwx5_8
}
function gz$gwx5_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_9)return __WXML_GLOBAL__.ops_cached.$gwx5_9
__WXML_GLOBAL__.ops_cached.$gwx5_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-loading'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_9);return __WXML_GLOBAL__.ops_cached.$gwx5_9
}
function gz$gwx5_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_10)return __WXML_GLOBAL__.ops_cached.$gwx5_10
__WXML_GLOBAL__.ops_cached.$gwx5_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price'])
Z(z[0])
Z([3,'price-curr'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'sku']],[3,'priceTextList']],[1,1]])
Z([[2,'!=='],[[6],[[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'sku']],[3,'origin_price']],[[6],[[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'sku']],[3,'price']]])
Z([3,'product-row-1'])
Z([3,'onClickGoUse'])
Z([3,'product-row-1-container'])
Z([[7],[3,'index']])
Z([[7],[3,'module_type']])
Z([3,'right-area-content'])
Z([[2,'||'],[[6],[[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'promotion']],[3,'promotion_text']],[1,true]])
Z([[9],[[8],'product',[[7],[3,'product']]],[[8],'type',[1,1]]])
Z(z[0])
Z([3,'product-row-2'])
Z(z[7])
Z(z[15])
Z(z[9])
Z(z[10])
Z([3,'tag-box'])
Z([[6],[[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'promotion']],[3,'promotion_text']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[6],[[6],[[7],[3,'product']],[3,'recommendList']],[1,0]],[3,'label_info']])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[8],'product',[[7],[3,'product']]])
Z(z[0])
Z([3,'product-row-3'])
Z(z[7])
Z(z[28])
Z(z[9])
Z(z[10])
Z(z[26])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_10);return __WXML_GLOBAL__.ops_cached.$gwx5_10
}
function gz$gwx5_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_11)return __WXML_GLOBAL__.ops_cached.$gwx5_11
__WXML_GLOBAL__.ops_cached.$gwx5_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_11);return __WXML_GLOBAL__.ops_cached.$gwx5_11
}
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={"m_./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml:getStyle":np_3,"p_./sub-activity-inner/new-comer-new/exp-info.wxs":np_0,"p_./sub-activity-inner/new-landing/index.wxs":np_1,"p_./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-activity-inner/new-comer-new/exp-info.wxs'] = nv_require("p_./sub-activity-inner/new-comer-new/exp-info.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_isNewStyle = (function (nv_a){if (!nv_a || !nv_a.nv_randomMoneyCouponGroup)return(!1);;var nv_b = nv_a.nv_randomMoneyCouponGroup;return(!("A" !== nv_b && "B" !== nv_b && "C" !== nv_b && "D" !== nv_b))});nv_module.nv_exports = ({nv_isNewStyle:nv_isNewStyle,});return nv_module.nv_exports;}

f_['./sub-activity-inner/new-comer-new/index.wxml']={};
f_['./sub-activity-inner/new-comer-new/index.wxml']['exp'] =f_['./sub-activity-inner/new-comer-new/exp-info.wxs'] || nv_require("p_./sub-activity-inner/new-comer-new/exp-info.wxs");
f_['./sub-activity-inner/new-comer-new/index.wxml']['exp']();

f_['./sub-activity-inner/new-landing/index.wxml']={};
f_['./sub-activity-inner/new-landing/index.wxml']['wxsModule'] =f_['./sub-activity-inner/new-landing/index.wxs'] || nv_require("p_./sub-activity-inner/new-landing/index.wxs");
f_['./sub-activity-inner/new-landing/index.wxml']['wxsModule']();

f_['./sub-activity-inner/new-landing/index.wxs'] = nv_require("p_./sub-activity-inner/new-landing/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_getFloat(nv_a){return(nv_a += "" , nv_a.nv_split(".")[(1)] || "")};function nv_getInt(nv_a){return(nv_a += "" , nv_a.nv_split(".")[(0)])};function nv_isShowOrigin(nv_a,nv_b){var nv_c = nv_a ? 20 + 14 * nv_getInt(nv_a).nv_length + 9 * nv_getFloat(nv_a):0;var nv_d = nv_b ? 20 + 15 * (nv_b + "").nv_length:0;return(160 - nv_c >= nv_d)};nv_module.nv_exports = ({nv_getFloat:nv_getFloat,nv_getInt:nv_getInt,nv_isShowOrigin:nv_isShowOrigin,});return nv_module.nv_exports;}

f_['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml']={};
f_['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml']['tools'] =f_['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxs'] || nv_require("p_./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxs");
f_['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml']['tools']();

f_['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxs'] = nv_require("p_./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_getTitleImgUrl = (function (nv_a){return("firstVisitor" === nv_a ? "https://p1.meituan.net/travelcube/7feab5a5ea385e8f384c3f50b5be99422125.png":"entranceTask" === nv_a ? "https://p0.meituan.net/travelcube/9a3983f432e448364b842131b8fec4e92364.png":"https://p0.meituan.net/travelcube/037b8d14a6cc407b590316e991fc02ff2064.png")});var nv_fenToYuan = (function (nv_a){return((nv_a / 100).nv_toFixed(1))});nv_module.nv_exports = ({nv_getTitleImgUrl:nv_getTitleImgUrl,nv_fenToYuan:nv_fenToYuan,});return nv_module.nv_exports;}

f_['./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml']={};
f_['./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml']['getStyle'] =nv_require("m_./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml:getStyle");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_listMinHeight){if (nv_listMinHeight){return('min-height:' + nv_listMinHeight + 'px')} else {return('min-height:100vh')}});return nv_module.nv_exports;}

var x=['./sub-activity-inner/common/base-component/action-sheet.wxml','./sub-activity-inner/common/base-component/alert.wxml','./sub-activity-inner/common/base-component/confirm.wxml','./sub-activity-inner/common/base-component/skyline-error.wxml','./sub-activity-inner/common/base-component/skyline-loading.wxml','./sub-activity-inner/common/base-component/skyline-sp-error.wxml','./sub-activity-inner/common/base-component/toast.wxml','./sub-activity-inner/common/base-template.wxml','./base-component/action-sheet.wxml','./base-component/alert.wxml','./base-component/confirm.wxml','./base-component/skyline-error.wxml','./base-component/skyline-loading.wxml','./base-component/skyline-sp-error.wxml','./base-component/toast.wxml','./sub-activity-inner/common/page-loading/index.wxml','./sub-activity-inner/new-comer-new/template/product-item.wxml','./sub-activity-inner/new-comer-new/template/skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_1()
var oB=_mz(z,'action-sheet',['bind:baseActionSheet',0,'itemList',1,'show',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx5_2()
var oD=_mz(z,'modal',['bind:clickBaseComponent',0,'message',1,'messagelist',1,'show',2,'textCancel',3,'textConfirm',4,'title',5,'type',6],[],e,s,gg)
_(r,oD)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx5_3()
var cF=_mz(z,'modal',['bind:clickBaseComponent',0,'bind:clickCloseButton',1,'message',1,'show',2,'showClose',3,'textCancel',4,'textConfirm',5,'title',6,'type',7],[],e,s,gg)
_(r,cF)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx5_4()
var oH=_mz(z,'skyline-error',['bgColor',0,'bind:tabErrorBase',1,'countDown',1,'img',2,'isInner',3,'message',4,'messageList',5,'show',6,'textConfirm',7,'type',8,'zindex',9],[],e,s,gg)
_(r,oH)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx5_5()
var oJ=_mz(z,'skyline-loading',['catchTouchMove',0,'show',1],[],e,s,gg)
_(r,oJ)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx5_6()
var aL=_mz(z,'skyline-error',['bind:tabErrorBase',0,'customerIp',1,'isInner',1,'message',2,'show',3,'textConfirm',4,'type',5],[],e,s,gg)
_(r,aL)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx5_7()
var eN=_mz(z,'toast',['bind:toastHide',0,'className',1,'duration',1,'message',2,'show',3],[],e,s,gg)
_(r,eN)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx5_8()
var oP=e_[x[7]].j
_ic(x[8],e_,x[7],e,s,r,gg);
_ic(x[9],e_,x[7],e,s,r,gg);
_ic(x[10],e_,x[7],e,s,r,gg);
_ic(x[11],e_,x[7],e,s,r,gg);
_ic(x[12],e_,x[7],e,s,r,gg);
_ic(x[13],e_,x[7],e,s,r,gg);
_ic(x[14],e_,x[7],e,s,r,gg);
oP.pop()
oP.pop()
oP.pop()
oP.pop()
oP.pop()
oP.pop()
oP.pop()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[x[8],x[9],x[10],x[11],x[12],x[13],x[14]]}
d_[x[15]]={}
d_[x[15]]["page-loading"]=function(e,s,r,gg){
var z=gz$gwx5_9()
var b=x[15]+':page-loading'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/common/page-loading/index.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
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
var m8=function(e,s,r,gg){
var z=gz$gwx5_9()
return r
}
e_[x[15]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
d_[x[16]]["price"]=function(e,s,r,gg){
var z=gz$gwx5_10()
var b=x[16]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/template/product-item.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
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
d_[x[16]]["product-row-1"]=function(e,s,r,gg){
var z=gz$gwx5_10()
var b=x[16]+':product-row-1'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/template/product-item.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',7,'class',1,'data-index',2,'data-module',3],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',11,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
var cF=_oz(z,14,e,s,gg)
var hG=_gd(x[16],cF,e_,d_)
if(hG){
var oH=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[16],1,1372)
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[16]]["product-row-2"]=function(e,s,r,gg){
var z=gz$gwx5_10()
var b=x[16]+':product-row-2'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/template/product-item.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',16,'class',1,'data-index',2,'data-module',3],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',20,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,25,oH,hG,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,24,cF,e,s,gg,fE,'item','index','')
oD.wxXCkey=1
_(oB,xC)
var aL=_v()
_(oB,aL)
var tM=_oz(z,27,e,s,gg)
var eN=_gd(x[16],tM,e_,d_)
if(eN){
var bO=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[16],1,2408)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[16]]["product-row-3"]=function(e,s,r,gg){
var z=gz$gwx5_10()
var b=x[16]+':product-row-3'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/template/product-item.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',29,'class',1,'data-index',2,'data-module',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,34,e,s,gg)
var fE=_gd(x[16],oD,e_,d_)
if(fE){
var cF=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[16],1,3104)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx5_10()
return r
}
e_[x[16]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
d_[x[17]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx5_11()
var b=x[17]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/template/skeleton.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx5_11()
return r
}
e_[x[17]]={f:m10,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/action-sheet.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/action-sheet.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/action-sheet.wxml'] = $gwx5( './sub-activity-inner/common/base-component/action-sheet.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/alert.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/alert.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/alert.wxml'] = $gwx5( './sub-activity-inner/common/base-component/alert.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/confirm.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/confirm.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/confirm.wxml'] = $gwx5( './sub-activity-inner/common/base-component/confirm.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/skyline-error.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/skyline-error.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/skyline-error.wxml'] = $gwx5( './sub-activity-inner/common/base-component/skyline-error.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/skyline-loading.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/skyline-loading.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/skyline-loading.wxml'] = $gwx5( './sub-activity-inner/common/base-component/skyline-loading.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/skyline-sp-error.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/skyline-sp-error.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/skyline-sp-error.wxml'] = $gwx5( './sub-activity-inner/common/base-component/skyline-sp-error.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-component/toast.wxml'] = [$gwx5, './sub-activity-inner/common/base-component/toast.wxml'];else __wxAppCode__['sub-activity-inner/common/base-component/toast.wxml'] = $gwx5( './sub-activity-inner/common/base-component/toast.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/base-template.wxml'] = [$gwx5, './sub-activity-inner/common/base-template.wxml'];else __wxAppCode__['sub-activity-inner/common/base-template.wxml'] = $gwx5( './sub-activity-inner/common/base-template.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/page-loading/index.wxml'] = [$gwx5, './sub-activity-inner/common/page-loading/index.wxml'];else __wxAppCode__['sub-activity-inner/common/page-loading/index.wxml'] = $gwx5( './sub-activity-inner/common/page-loading/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-comer-new/template/product-item.wxml'] = [$gwx5, './sub-activity-inner/new-comer-new/template/product-item.wxml'];else __wxAppCode__['sub-activity-inner/new-comer-new/template/product-item.wxml'] = $gwx5( './sub-activity-inner/new-comer-new/template/product-item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-comer-new/template/skeleton.wxml'] = [$gwx5, './sub-activity-inner/new-comer-new/template/skeleton.wxml'];else __wxAppCode__['sub-activity-inner/new-comer-new/template/skeleton.wxml'] = $gwx5( './sub-activity-inner/new-comer-new/template/skeleton.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/common/js/subscribeMessage-cash.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../api/index.js").cashSubNotice,s=require("../../../api/wx.js").requestSubscribeMessage;exports.default=function(n,i){return new Promise(function(){var n=r(e().mark((function r(n,a){var u,c,o,p,b,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,u=i.tmplIds,c=void 0===u?[]:u,o=i.activityUuid,p=i.teamId,wx.requestSubscribeMessage){e.next=4;break}throw new Error("不支持订阅消息");case 4:return e.next=6,s({tmplIds:c,_bizType:"",_scenesType:""});case 6:if("requestSubscribeMessage:ok"===(b=e.sent).errMsg){e.next=9;break}throw new Error("订阅消息异常");case 9:return d=c.filter((function(e){return b&&"accept"===b[e]})),e.next=12,t({activityUuid:o,teamId:p,tids:d.join(";;")});case 12:n(),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(0),a(e.t0);case 18:case"end":return e.stop()}}),r,null,[[0,15]])})));return function(e,r){return n.apply(this,arguments)}}())};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/common/js/subscribeMessage-cash.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../@babel/runtime/helpers/objectSpread2"),e=require("../api/analytics.js").event;module.exports={lxPrizeCoupon:function(i,t,l){e({event_type:i,val_bid:t,val_lab:{custom:a({},l)}})},_lxViewClick:function(i,t){var l=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};e({event_type:i,val_bid:t,val_lab:{custom:a({},l)}})},lxClickPageList:function(a){var i="",t=a.type,l=a.data;switch(t){case"rule":i="b_waimai_n1tpglxq_mc";break;case"history":i="b_waimai_a9or3vl9_mc";break;case"awards":i="b_waimai_62zyv9pa_mc";break;default:i=""}e({event_type:"click",val_bid:i,val_lab:{custom:l}})},lxPageMainModuleView:function(i){e({event_type:"view",val_bid:"b_waimai_3dvcx913_mv",val_lab:a({},i)})},lxPageMainModuleClick:function(i){e({event_type:"click",val_bid:"b_waimai_i82supuy_mc",val_lab:a({},i)})},buttonClick:function(i){var t=i.type,l=i.data,_="";switch(t){case"use":_="b_waimai_50jg3d1h_mc";break;case"invite":_="b_waimai_mue4yvmv_mc";break;default:_=""}e({event_type:"click",val_bid:_,val_lab:a({},l)})},joinModal:function(i){var t=i.type,l=i.data,_=i.bid;e({event_type:t,val_bid:_,val_lab:a({},l)})},productLx:function(i){var t=i.type,l=i.data,_=i.bid;e({event_type:t,val_bid:_,val_lab:a({},l)})},awardLx:function(i){var t=i.type,l=i.data,_=i.bid;e({event_type:t,val_bid:_,val_lab:a({},l)})}};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-comer-new/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var i=require("../../api/analytics.js"),_=i.event,e=i.manual_pv,t=require("../../utils/get-poi-id.js");exports.default=function(i){return Object.assign(i,{_lxPV:function(){e({c_id:"c_waimai_baopinnative",val_lab:{custom:{source_id:this.args.source_id}}})},_lxSwitchAddress:function(){_({event_type:"click",val_bid:"b_waimai_location_mc",val_lab:{source_id:this.args.source_id,supply:this.comerData.has_new_product}})},onClickPoiItem:function(i){var e=i.detail.currentTarget.dataset,o=e.index,s=e.poi,a=s.poi_id_str,d=s.id;console.log("===========sss",{event_type:"click",val_bid:"b_waimai_shoplist_mc",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(d,a),index:o,source_id:this.args.source_id}}),_({event_type:"click",val_bid:"b_waimai_shoplist_mc",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(d,a),index:o,source_id:this.args.source_id}})},onPoiListItemShow:function(i){var e=i.detail.currentTarget.dataset,o=e.index,s=e.poi,a=s.poi_id_str,d=s.id;console.log("===========sss",{event_type:"view",val_bid:"b_waimai_shoplist_mv",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(d,a),index:o,source_id:this.args.source_id}}),_({event_type:"view",val_bid:"b_waimai_shoplist_mv",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(d,a),index:o,source_id:this.args.source_id}})},onProductItemClick:function(i){var e=i.detail.currentTarget.dataset,o=e.index,s=e.spuid,a=e.poi,d=a.poi_id_str,n=a.id,c=a.products;console.log("]]]]]]]]]]]]",{event_type:"click",val_bid:"b_waimai_shoplist_sku_mc",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(n,d),index:o,spu_id:s,source_id:this.args.source_id,sku_id:c[o].sku_id}}),_({event_type:"click",val_bid:"b_waimai_shoplist_sku_mc",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(n,d),index:o,spu_id:s,source_id:this.args.source_id,sku_id:c[o].sku_id}})},onProductItemShow:function(i){var e=i.detail.currentTarget.dataset,o=e.index,s=e.spuid,a=e.poi,d=a.poi_id_str,n=a.id,c=a.products;console.log("]]]]]]]]]]]]",{event_type:"view",val_bid:"b_waimai_shoplist_sku_mv",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(n,d),index:o,spu_id:s,source_id:this.args.source_id,sku_id:c[o].sku_id}}),_({event_type:"view",val_bid:"b_waimai_shoplist_sku_mv",val_lab:{st_id:this.recomendPoiExtra.strategy_id,poi_id:t(n,d),index:o,spu_id:s,source_id:this.args.source_id,sku_id:c[o].sku_id}})},_lx_crossLine:function(i,e){_({event_type:i,val_bid:e,val_lab:{source_id:this.args.source_id,supply:this.comerData.has_new_product}})},_lxGetCoupon:function(i,e,t){console.log("===========",{event_type:i,val_bid:e,val_lab:t}),_({event_type:i,val_bid:e,val_lab:t})},_ruleClick:function(){_({event_type:"click",val_bid:"b_waimai_rules_mc"})},_lx_showMore:function(i,e,t,o){console.log("===========",{event_type:e,val_bid:i,module:t,source_id:o}),_({event_type:e,val_bid:i,module:t,source_id:o})},_recommendPoiLxData:function(i,e,t){var o=t.poi_id,s=t.index;_({val_bid:i,event_type:e,val_lab:{st_id:this.poi_hangSpu_buried_point,poi_id:o,index:s}})},_recomendPoiView:function(i){this._recommendPoiLxData("b_waimai_shoplist_mv","view",i)},_recomendPoiClick:function(i){this._recommendPoiLxData("b_waimai_shoplist_mc","click",i)},_hangDownProductLxData:function(i,e,t){var o=t.poi_id,s=t.spu_id,a=t.index,d=t.sku_id;_({val_bid:i,event_type:e,val_lab:{poi_id:o,spu_id:s,index:a,st_id:this.poi_hangSpu_buried_point,sku_id:d}})},_hangDownProductView:function(i){this._hangDownProductLxData("b_waimai_shoplist_sku_mv","view",i)},_hangDownProductClick:function(i){this._hangDownProductLxData("b_waimai_shoplist_sku_mc","click",i)},_newUserCouponLxData:function(i,e,t){console.log("红包埋点",i,e,t);var o=t.detail,s=o.coupon_id,a=o.status;_({event_type:i,val_bid:e,val_lab:{coupon_id:s,status:a,coupon_status:a}})},_newUserCouponView:function(i){this._newUserCouponLxData("click","b_waimai_baopincoupon_mv",i)},_newUserCouponClick:function(i){this._newUserCouponLxData("view","b_waimai_baopincoupon_mc",i)},_hookPoiGoUseView:function(i){var e=i.detail,t=e.bid,o=e.poi_id,s=e.sku_id,a=e.index;_({event_type:"view",val_bid:t,val_lab:{stid:this.bigSaleStrategyId,poi_id:o,sku_id:s,st_id:this.bigSaleStrategyId,source_id:this.args.source_id,sku_index:a}})},_hookPoiGoUseClick:function(i){var e=i.detail,t=e.bid,o=e.poi_id,s=e.sku_id;_({event_type:"click",val_bid:t,val_lab:{stid:this.bigSaleStrategyId,poi_id:o,sku_id:s,st_id:this.bigSaleStrategyId}})},_hookPoiMoreClick:function(){_({event_type:"click",val_bid:"b_waimai_wv3x96ef_mc"})}}),i};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-comer-new/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-comer-new/parse-new-user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../new-comer-old/parse-new-user.js"),o=require("../../utils/get-poi-id.js"),r=require("../../utils/fix-webp.js").fixWebp,t=function(e){var o=(e||{}).json_data;return o&&o.title||""},i=function(e){var r=e.item,t=e.index,i=e.module,_=e.module_type,s=e.extra;try{var u=r.json_data,n=u.poi_id_str,d=u.id,a=u.recommendList[0],p=a.id,c=a.sku_type,l=a.skus[0],m=l.id,f=l.price;return{st_id:s.strategy_id,poi_id:o(d,n),spu_id:p,index:t,sku_id:m,module:i,module_type:_,current_price:f,type:c,source_id:s.source_id,supply:s.has_new_product}}catch(e){return console.error(e),{}}},_=function(e,o,t){console.log("=========",t);var _=e.products||[],s=[];return _.forEach((function(e,_){var u,n,d=e&&e.json_data||{},a=d.label_info,p=d.name,c=d.pic_url,l=d.id,m=d.poi_id_str,f=d.delivery_time_tip,h=d.shipping_fee,b=d.recommendList;s.push({name:p,pic_url:r(c),id:l,poi_id_str:m,label_info:a,delivery_time_tip:f,shipping_fee:h,recommendList:(u=b||[],n=[],u.forEach((function(e){var o=e.id,t=e.name,i=e.picture,_=e.promotion,s=e.label_info,u=e.skus,d=void 0===u?[]:u,a=e.product_label_picture,p=e.attrs,c=e.sku_type,l=d[0]||{},m=l.price,f=l.origin_price,h=l.id;n.push({id:o,name:t,picture:r(i),promotion:_,label_info:s,sku:{id:h,price:m,origin_price:f,priceTextList:m.toString().split(".")},product_label_picture:r(a),attrs:p,sku_type:c})})),n),lab:i({item:e,index:_,module:o,module_type:3===o?1:0,extra:t})})})),s},s=function(e){return(e.ids||[]).length},u=function(e){return{1:{module:1,source_id:e.source_id},2:{module:1,source_id:e.source_id},3:{module:1,source_id:e.source_id}}},n=function(e,o){return Object.assign(e||{},{strategy_id:((o||{}).extra_info||{}).strategy_id})};module.exports={parseNewComerData:function(o,r){var i=o||{},d=i.cross_line_info,a=i.bg_info,p=i.marjor_products_title,c=i.major_products,l=i.hotsale_products_title,m=i.hotsale_products,f=i.normal_products_title,h=i.normal_products,b=i.coupon_info,g=(0,e.parseNewUserCoupon)(b&&b.json_data&&b.json_data.coupon_list);return g&&g[0]&&(g[0].lab={coupon_id:g[0].coupon_id,coupon_status:g[0].coupon_status,source_id:r.source_id,coupon_amount:g[0].coupon_value,coupon_threshold:g[0].limit_price_value}),r.has_new_product=o.has_new_product,{cross_line_info:d,bg_info:a,newUserCoupon:g,marjor_products_title:t(p),hotsale_products_title:t(l),normal_products_title:t(f),major_products:_(c||{},1,n(r,c)),hotsale_products:_(m||{},2,n(r,m)),normal_products:_(h||{},3,n(r,h)),major_products_number:s(c||{}),hotsale_products_number:s(m||{}),normal_products_number:s(h||{}),showMoreLab:u(r),marjorStid:((c||{}).extra_info||{}).strategy_id,hotsaleStid:((m||{}).extra_info||{}).strategy_id,normalStid:((h||{}).extra_info||{}).strategy_id,has_new_product:o.has_new_product}},parseList:_};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-comer-new/parse-new-user.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-comer-old/parse-new-user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=e[0];if(!o)return[];var t=o||{},n=t.coupon_status,i=t.activity_id,u=t.coupon_id,r=t.coupon_id_str,_=t.coupon_type,s=t.coupon_pool_id,p=t.extra_data,c=t.coupon_name,a=t.channel_url_key,d=t.coupon_value,l=t.useRule,w=t.coupon_condition_text,m=t.etime,v=t.ctime,U=t.main_title,g=t.sub_title,y=t.coupon_button_text,f=t.exp_info;return[{coupon_status:n,activity_id:i,coupon_id:u,coupon_id_str:r,coupon_type:_,coupon_pool_id:s,extra_data:p,coupon_name:c,channel_url_key:a,coupon_value:d,useRule:l,coupon_condition_text:w,etime:m,ctime:v,main_title:U,sub_title:g,countTime:m-Math.floor((new Date).valueOf()/1e3),coupon_button_text:y,exp_info:f}]},o=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.map((function(e){var o=e||{},t=o.picture,n=o.label_info,i=void 0===n?[]:n,u=o.name,r=o.poi_name,_=o.price,s=o.origin_price,p=o.wm_poi_id,c=o.poi_id_str,a=o.spu_id,d=o.sku_id,l=o.attrs,w=o.sku_type;return{picture:t,label_info:i.map((function(e){return{content:e.content}})),name:u,poi_name:r,price:_,origin_price:s,wm_poi_id:p,poi_id_str:c,spu_id:a,sku_id:d,attrs:l,sku_type:w}}))};module.exports={parseNewUserCoupon:e,parseNewUserRegion:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.newUserProducts,i=void 0===n?[]:n,u=t.newUserCouponList,r=void 0===u?[]:u,_=t.sku_source,s=t.strategyId,p=t.user_type,c=t.newUserRegionTitle,a=t.newUserRegionSubTitle,d=t.newUserRegionProductTitle,l=t.newUserRegionProductSubTitle,w=t.showCountDown,m=t.jumpUrlType;return{newUserProducts:o(i),newUserCouponList:e(r),sku_source:_,strategyId:s,user_type:p,newUserRegionTitle:c,newUserRegionSubTitle:a,newUserRegionProductTitle:d,newUserRegionProductSubTitle:l,showCountDown:w,jumpUrlType:m}},parseNewUserProducts:o};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-comer-old/parse-new-user.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-landing/log-data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={product:{view:"b_waimai_p8te26aw_mv",click:"b_waimai_p8te26aw_mc"},productMore:{view:"b_waimai_grtll3a1_mv",click:"b_waimai_grtll3a1_mc"},poi:{view:"b_waimai_zup84hv6_mv",card:"b_waimai_zup84hv6_mc",shop:"b_waimai_6wjld2c2_mc",discount:"b_waimai_avpxesll_mc"},poiProduct:{view:"b_waimai_uimqrakh_mv",click:"b_waimai_uimqrakh_mc"},goIndex:{view:"b_waimai_2isxb48m_mv",click:"b_waimai_2isxb48m_mc"}};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-landing/log-data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-landing/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../api/analytics.js").event,a={_lxClickTab:function(a){var t=this.data.poiMap[a].lxTabData;i({event_type:"click",val_bid:"b_waimai_hrj3oo53_mc",val_lab:t})},_lxClickPoi:function(a,t){var l={event_type:"click",val_bid:"b_waimai_zup84hv6_mc",val_lab:this._getPoiItem(a,t).lxData};i(l)},_lxClickCouponExpose:function(a,t){var l=this._getPoiItem(a,t),_={event_type:"click",val_bid:"b_waimai_vq1ujuo6_mc",val_lab:Object.assign({click_type:"up"===l.promotiontipDisp?0:1},l.lxData)};i(_)},_lxClickDynamicTag:function(a,t){var l={event_type:"click",val_bid:"b_waimai_avpxesll_mc",val_lab:this._getPoiItem(a,t).lxData};i(l)},_lxClickGoUseCoupon:function(a,t){var l={event_type:"click",val_bid:"b_waimai_6wjld2c2_mc",val_lab:this._getPoiItem(a,t).lxData};i(l)},_lxClickPoiProduct:function(a,t,l){var _={event_type:"click",val_bid:"b_waimai_uimqrakh_mc",val_lab:this._getPoiItem(a,t).productList[l].lxData};i(_)},_getPoiItem:function(i,a){return this.data.poiMap[i].list[a]}};module.exports=function(i){return Object.assign(i,a),i};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-landing/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-user-coupon/collection_award/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../api/analytics.js"),i=t.event,a=t.manual_pv;exports.default=function(t){Object.assign(t,{__PV:function(){try{a({c_id:"c_waimai_whdqnc6p",val_lab:{custom:{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999}}})}catch(t){console.log("__PV 埋点失败",t)}},__tabSwitchLog:function(){try{i({event_type:"click",val_bid:"b_waimai_hm2dwmbt_mc",val_lab:{custom:{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,btn_type:this.data.currAwardStatus}}})}catch(t){console.log("__tabSwitchLog 埋点失败",t)}},btnLxView:function(){i({event_type:"view",val_bid:"b_waimai_o4k4goup_mv",val_lab:{custom:{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,button_status:this.data.activityInfo.amount>.3?2:1}}})},btnLxClick:function(){i({event_type:"click",val_bid:"b_waimai_o4k4goup_mc",val_lab:{custom:{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,button_status:this.data.activityInfo.amount>.3?2:1}}})}})};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-user-coupon/collection_award/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-user-coupon/js/processHighlightText.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t){return t?t.split(/(#.*?#)/).map((function(t){return t.startsWith("#")&&t.endsWith("#")?{text:t.slice(1,-1),highlight:!0}:{text:t,highlight:!1}})):{text:"",highlight:!1}};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-user-coupon/js/processHighlightText.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-user-coupon/js/share-goods-and-poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../@babel/runtime/helpers/objectSpread2"),s=e(require("../../../utils/business/errorInfoReport.js")),d=e(require("../../../utils/format-dynamic-labels.js")),n=e(require("../../../utils/infinite-list-utils.js")),u=require("../../../utils/nav.js"),p=require("../../../adapter/index.js"),c=p.wxAPI,l=p.globalData,b=require("../../../utils/filter-empty-properties.js").filterEmptyProperties,f=require("./processHighlightText.js"),g=c.navigateTo,_=require("../../../api/index.js"),h=_.inviteGoodsMod,M=_.invitePoiMod,m=_.inviteQrcode,I=_.inviteGetCoupon,v=require("../../../constants.js").NAME,P={adapterDataOfPopGroupA:{}};exports.default=function(e){var p=e.data;return e.data=Object.assign(p,P),Object.assign(e,{initGoodsModule:function(e){this.pageGoodsModuleMetricsHandler=this.startMetricsPoint("page_load_speed_goods"),this.goodsRequestParams={pageNum:0,pageSize:15,poi_id_str:this.poi_id_str,spu_id:this.spu_id,from:this.from,channel_id:this.channel_id,rule_id:this.rule_id,tabId:"",secondGrabTabId:""};var t={};this.poi_id_str&&!this.spu_id&&(t.packUpCouponModule=!0,t.packUpGoodsModule=!0),this.spu_id&&(t.packUpCouponModule=!0),e&&(t.currentGoodsIndex=0,t.currentSecondGoodsIndex=0),this.setData(t),this.requestGoodsList(e)},initPoiModule:function(e){this.pagePoiModuleMetricsHandler=this.startMetricsPoint("page_load_speed_poi"),this.poiRequestParams={pageNum:0,pageSize:15,poi_id_str:this.poi_id_str,channel_id:this.channel_id,rule_id:this.rule_id,tabId:"",secondGrabTabId:""},e&&this.setData({currentPoiIndex:0,currentSecondPoiIndex:0}),this.requestPoiList(e)},switchTab:function(e){var t=e.detail,a=t.tabActive;"goods"===a?this.switchGoodParams(t):"store"===a&&this.switchPoiParams(t)},switchGoodParams:function(e){this.goodsRequestParams=r(r({},this.goodsRequestParams),{},{pageNum:0,pageTraceId:void 0,spu_id:""}),this.goodsRequestParams=this.updateParams(this.goodsRequestParams,e,"Goods"),this.requestGoodsList(!1,!0)},switchPoiParams:function(e){this.poiRequestParams=r(r({},this.poiRequestParams),{},{pageNum:0,pageTraceId:void 0}),this.poiRequestParams=this.updateParams(this.poiRequestParams,e,"Poi"),this.requestPoiList(!1,!0)},setSecondIndex:function(e){var t=e.firstTabIndex,a=e.secondTabIndex,o=e.tabActive;this.setData(i(i({},"currentSecond".concat(o,"Index"),a),"current".concat(o,"Index"),t))},updateParams:function(e,t,a){var o=t.firstTabIndex,i=t.secondTabIndex,r="Goods"===a?this.data.goodsData.tabMod:this.data.poiModuleData.tabMod,s=r[o].secondGrabTabs&&r[o].secondGrabTabs.length>0;return e.secondGrabTabId=s?r[o].secondGrabTabs[i].tabId:"",e.tabId=r[o].tabId,this.setSecondIndex({firstTabIndex:o,secondTabIndex:i,tabActive:a}),e},resetGoodsRequestParams:function(e){var t=this.data.goodsData&&this.data.goodsData.poi&&this.data.goodsData.poi.poi_id_str||"";l.selectPoiInfo&&(t=l.selectPoiInfo.poi_id_str),e&&!l.selectPoiInfo&&(t="",this.setData({"goodsData.poi":null})),this.goodsRequestParams={pageNum:0,pageSize:15,poi_id_str:t,from:this.from,channel_id:this.channel_id,rule_id:this.rule_id,sku_id:"",tabId:"",secondGrabTabId:""},this.setData({"goodsData.tabMod":[],currentGoodsIndex:0,currentSecondGoodsIndex:0})},resetPoiRequestParams:function(){var e="";l.selectPoiInfo&&(e=l.selectPoiInfo.poi_id_str),this.poiRequestParams={pageNum:0,pageSize:15,channel_id:this.channel_id,rule_id:this.rule_id,poi_id_str:e,tabId:"",secondGrabTabId:""},this.setData({"poiModuleData.tabMod":[],currentPoiIndex:0,currentSecondPoiIndex:0})},handleToast:function(e){var t=e.detail;this.toast({message:t})},requestGoodsList:function(e,t){var i=this;return o(a().mark((function o(){var r,d,u,p,c,l,b,f,g,_,M,m,I,v,P,D,G,T,x,q,S,y,R,A,w,U,E,H;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!i.data.goodsData||!i.data.goodsData.isLoading||t){a.next=2;break}return a.abrupt("return");case 2:r=i.data,d=r.currentGoodsIndex,u=r.currentSecondGoodsIndex,p=i.goodsRequestParams.pageNum,c="",l="";try{b=i.data.goodsData.tabMod,f=b[d].secondGrabTabs&&b[d].secondGrabTabs.length>0,c=i.data.goodsData.tabMod[d].tabId,l=f?i.data.goodsData.tabMod[d].secondGrabTabs[u].tabId:"",i.goodsRequestParams.tabId=c,i.goodsRequestParams.secondGrabTabId=l}catch(e){c="",l=""}return g={mainTitle:"没有找到附近活动商品",subTitle:"换个地址看看"},a.prev=8,_={"goodsData.isEnd":!1,"goodsData.isError":!1,"goodsData.isLoading":!0,"goodsData.isEmpty":!1,"goodsData.errorType":""},!0===e&&(_["goodsData.tabMod"]=[]),0===p&&(_["goodsData.list"]=[]),i.setData(_),i.pageGoodsModuleMetricsHandler&&i.pageGoodsModuleMetricsHandler.pointId&&i.pageGoodsModuleMetricsHandler.add({step:1}),a.next=16,h(i.goodsRequestParams);case 16:if(M=a.sent,!t){a.next=22;break}if(i.goodsRequestParams.tabId===c||""!==i.goodsRequestParams.secondGrabTabId){a.next=20;break}return a.abrupt("return");case 20:if(""===i.goodsRequestParams.secondGrabTabId||i.goodsRequestParams.tabId===c&&i.goodsRequestParams.secondGrabTabId===l){a.next=22;break}return a.abrupt("return");case 22:i.pageGoodsModuleMetricsHandler&&i.pageGoodsModuleMetricsHandler.pointId&&i.pageGoodsModuleMetricsHandler.add({step:2}),s.default.raptorSetMetric("SGInviteGoodsModApiSuccess",1,{activityUuid:i.activityUuid,isInit:e}),I=(m=M||{}).poi,v=m.pagination,P=m.st_id,D=m.pageTraceId,G=m.tabMod,T=m.list,x=i.data.goodsData||{},q=x.tabMod,S=e?i.filterTabModArr(G):q,y=!v||!v.nextPage,R=(T||[]).map((function(e){return e.goodsInfo.priceList=e.goodsInfo.price.split("."),e.goodsInfo.st_id=P,e})),I?(g.mainTitle="没有找到特惠商品",g.subTitle="",g.buttonText="进店查看更多商品"):(g.mainTitle="没有找到附近活动商品",g.subTitle="换个地址看看",g.buttonText=""),p>0?(A=i.data.goodsData.list.concat(R),i.setData(Object.assign({"goodsData.isEnd":A.length>49||y,"goodsData.isLoading":!1},n.default.splice(i.data.goodsData.list.length,"goodsData.list",R)),(function(){s.default.raptorSetMetric("SGInviteGoodsModRenderedSuccess",1,{activityUuid:i.activityUuid,isInit:e})}))):i.setData({goodsData:{poi:I,tabMod:S,list:R,isEnd:y,isLoading:!1,noPoiObj:g,isEmpty:!R.length,random:i.goodsRequestParams.tabId?i.data.goodsData.random:Math.random()}},(function(){i.handleScrollTabIntoView(),i.pageGoodsModuleMetricsHandler&&i.pageGoodsModuleMetricsHandler.pointId&&i.pageGoodsModuleMetricsHandler.add({step:3}).end(),s.default.raptorSetMetric("SGInviteGoodsModRenderedSuccess",1,{activityUuid:i.activityUuid,isInit:e})})),i.goodsRequestParams.pageTraceId=D,i.goodsRequestParams.pageNum=p+(R.length?1:0),a.next=40;break;case 35:a.prev=35,a.t0=a.catch(8),i.pageGoodsModuleMetricsHandler&&i.pageGoodsModuleMetricsHandler.pointId&&i.pageGoodsModuleMetricsHandler.add({step:"err_end"}).end(),w=function(){i.setData({"goodsData.isLoading":!1,"goodsData.isError":!0,"goodsData.errorType":12===a.t0.code?"noAddr":""}),i.handleScrollTabIntoView()},a.t0.code?(U=a.t0.code,E=a.t0.msg,9===U?i.setData({goodsData:{}}):w(),s.default.raptorSetMetric("SGInviteGoodsModApiFail",1,{code:U,msg:E,activityUuid:i.activityUuid,isInit:e})):(w(),H=a.t0 instanceof Error?"".concat(a.t0):a.t0,s.default.reportErrorInfo("sg-invite-goods-mod-js-error",H));case 40:return a.prev=40,t&&i.scrollToTabTop(),a.finish(40);case 43:case"end":return a.stop()}}),o,null,[[8,35,40,43]])})))()},filterTabModArr:function(e){if(!e)return e;try{var a=e.findIndex((function(e){return 1999===e.tabId}));if(-1!==a)if(e[a].secondGrabTabs){e[a].secondGrabTabs.forEach((function(e){e.highLights=e.tabRuleText?f(e.tabRuleText):[]})),e[a].secondGrabTabs=e[a].secondGrabTabs.slice(0,10);var o=e.splice(a,1),i=t(o,1)[0];e.splice(1,0,i)}else e.splice(a,1);return e}catch(e){return[]}},requestPoiList:function(e,t){var i=this;return o(a().mark((function o(){var r,u,p,c,l,b,f,g,_,h,m,I,v,P,D,G,T,x,q,S,y,R,A,w,U;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!i.data.poiModuleData||!i.poiModuleDataIsLoading||t){a.next=2;break}return a.abrupt("return");case 2:r=i.data,u=r.currentPoiIndex,p=r.currentSecondPoiIndex,c=i.poiRequestParams.pageNum,l="",b="";try{f=i.data.poiModuleData.tabMod,g=f[u].secondGrabTabs&&f[u].secondGrabTabs.length>0,l=i.data.poiModuleData.tabMod[u].tabId,b=g?i.data.poiModuleData.tabMod[u].secondGrabTabs[p].tabId:"",i.poiRequestParams.tabId=l,i.poiRequestParams.secondGrabTabId=b}catch(e){l="",b=""}return i.poiModuleDataIsLoading=!0,_={"poiModuleData.isEnd":!1,"poiModuleData.isError":!1,"poiModuleData.isLoading":!0,"poiModuleData.isEmpty":!0,"poiModuleData.errorType":""},e&&(_["poiModuleData.tabMod"]=[]),0===c&&(_["poiModuleData.list"]=[]),i.setData(_),a.prev=12,i.pagePoiModuleMetricsHandler&&i.pagePoiModuleMetricsHandler.pointId&&i.pagePoiModuleMetricsHandler.add({step:1}),a.next=16,M(i.poiRequestParams);case 16:if(h=a.sent,!t){a.next=22;break}if(i.poiRequestParams.tabId===l||""!==i.poiRequestParams.secondGrabTabId){a.next=20;break}return a.abrupt("return");case 20:if(""===i.poiRequestParams.secondGrabTabId||i.poiRequestParams.tabId===l&&i.poiRequestParams.secondGrabTabId===b){a.next=22;break}return a.abrupt("return");case 22:i.pagePoiModuleMetricsHandler&&i.pagePoiModuleMetricsHandler.pointId&&i.pagePoiModuleMetricsHandler.add({step:2}),s.default.raptorSetMetric("SGinvitePoiModApiSuccess",1,{activityUuid:i.activityUuid,isInit:0===c}),I=(m=h||{}).pagination,v=m.list,P=m.tabMod,D=m.pageTraceId,G=i.data.poiModuleData||{},T=G.tabMod,x=e?i.filterTabModArr(P):T,q=!I||!I.nextPage,S=(v||[]).map((function(e){return e.poiInfo.label&&e.poiInfo.label.length&&(e.poiInfo.label.length>2&&(e.poiInfo.label=e.poiInfo.label.slice(0,2)),e.poiInfo.label=(0,d.default)(e.poiInfo.label)),e})),y=S||[],c>0&&(y=i.data.poiModuleData.list.concat(S)),i.poiModuleDataIsLoading=!1,c>0?i.setData(Object.assign({"poiModuleData.isEnd":y.length>49||q,"poiModuleData.isLoading":!1},n.default.splice(i.data.poiModuleData.list.length,"poiModuleData.list",S)),(function(){s.default.raptorSetMetric("SGinvitePoiModRenderedSuccess",1,{activityUuid:i.activityUuid,isInit:0===c})})):i.setData({poiModuleData:{list:y,tabMod:x,isEmpty:!y.length,isEnd:q,isLoading:!1,isError:!1,random:Math.random()}},(function(){i.handleScrollTabIntoView(),i.pagePoiModuleMetricsHandler&&i.pagePoiModuleMetricsHandler.pointId&&i.pagePoiModuleMetricsHandler.add({step:3}).end(),s.default.raptorSetMetric("SGinvitePoiModRenderedSuccess",1,{activityUuid:i.activityUuid,isInit:0===c})})),i.poiRequestParams.pageTraceId=D,i.poiRequestParams.pageNum=c+(S.length?1:0),a.next=43;break;case 37:a.prev=37,a.t0=a.catch(12),i.pagePoiModuleMetricsHandler&&i.pagePoiModuleMetricsHandler.pointId&&i.pagePoiModuleMetricsHandler.add({step:"err_end"}).end(),i.poiModuleDataIsLoading=!1,R=function(){i.setData({"poiModuleData.isLoading":!1,"poiModuleData.isError":!0,"poiModuleData.errorType":12===a.t0.code?"noAddr":""}),i.handleScrollTabIntoView()},a.t0.code?(A=a.t0.code,w=a.t0.msg,9===A?i.setData({poiModuleData:{}}):R(),s.default.raptorSetMetric("SGInvitePoiModApiFail",1,{code:A,msg:w})):(R(),U=a.t0 instanceof Error?"".concat(a.t0):a.t0,s.default.reportErrorInfo("sg-invite-poi-mod-js-error",U));case 43:return a.prev=43,t&&i.scrollToTabTop(),a.finish(43);case 46:case"end":return a.stop()}}),o,null,[[12,37,43,46]])})))()},getQrcodeType:function(){return v},getNewUserCouponQrCode:function(e){var t=this;return o(a().mark((function o(){var i,d,n,u,p,c,l,b,f;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,i=t.data.activityInfo.inviteShareInfo,d=i.activityUuid,n=i.teamId,u={activityUuid:d,teamId:n,activityName:"inviteOverBookEntrancePoi",type:t.getQrcodeType(),rule_id:t.data.Lxparams.rule_id,channel_id:t.data.Lxparams.channel_id},a.next=5,m(r(r({},u),e));case 5:return p=a.sent,c=p.qrcodeUrl,a.abrupt("return",c);case 10:return a.prev=10,a.t0=a.catch(0),a.t0.code?(l=a.t0.code,b=a.t0.msg,s.default.raptorSetMetric("SGInviteQrCodeApiFail",1,{code:l,msg:b})):(f=a.t0 instanceof Error?"".concat(a.t0):a.t0,s.default.reportErrorInfo("sg-invite-qrcode-js-error",f)),a.abrupt("return","");case 14:case"end":return a.stop()}}),o,null,[[0,10]])})))()},handdleProductClick:function(e){return o(a().mark((function t(){var o,i,r,d,n,p,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=(e||{}).detail.cardInfo,i=(o||{}).send_coupon,t.next=5,I({data:i});case 5:r=t.sent,d=r.scheme,(0,u.goByScheme)(d),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),t.t0.code?(n=t.t0.code,p=t.t0.msg,s.default.raptorSetMetric("SGInviteGetCouponApiFail",1,{code:n,msg:p})):(c=t.t0 instanceof Error?"".concat(t.t0):t.t0,s.default.reportErrorInfo("sg-invite-get-coupon-js-error",c));case 13:case"end":return t.stop()}}),t,null,[[0,10]])})))()},hiddenShareCard:function(){this.setData({showSharePanel:!1})},getQrParams:function(){var e=(this.data||{}).popGroupAData||{},t=e.dialogType,a=e.poiInfo,o=e.productInfo,i=(a||{}).poi_id_str;if("poi"===t)return{poiIdStr:i,share_type:"share_store"};var r=o||{},s=r.sku_id,d=r.spu_id,n=r.share_info,u=r.send_coupon;return{skuId:s,spuId:d,poiIdStr:i,share_type:n.share_type,sendCoupon:u}},setShareCanvas2Data:function(e,t,a){var o=(this.data||{}).adapterDataOfPopGroupA,i=(e||{}).share_info,r=i||{},s=r.card_title,d=r.share_url,n=o||{},u=n.amount,p=n.couponAmount,c=n.invitedNewUserBonus,l=n.curAvatar,b=n.priceAbtest,f=n.teamId,g=n.roleStatus,_=n.ownerUserType,h={poi_info:{poi_name:"",poi_id_str:"",poi_picture:"",poi_additional_label:[c].filter((function(e){return!!e}))},product_info:{product_pic:"",product_name:"",price:0,underline_price:0,multi_product:!1,price_tips:"",preferential_label:"",cnt:0},common_info:{sub_card_title:s||"",path:d||"",user_avatar:l||"",invite_new_cash_scene_pop:a,wx_path:d||"",activity_user_type:g},discount_info:{discount_amount:u,invited_user_max_bonus:p,team_id:f,owner_user_type:_},dialog_type:t,dialog_source:"new-user-coupon"};if("goods"===t){var M=e||{},m=M.poi_id_str,I=M.poi_name,v=M.product_name,P=M.product_pic,D=M.poi_pic,G=M.price,T=M.price_tips,x=M.preferential_label,q=M.origin_price,S=M.price_suffix,y=M.cnt,R=M.send_coupon,A=M.sku_id,w=M.spu_id;h.poi_info.poi_id_str=m,h.poi_info.poi_name=I,h.poi_info.poi_picture=D,h.product_info.product_name=v,h.product_info.product_pic=P,h.product_info.price=G,h.product_info.underline_price=q,h.product_info.price_tips=T,h.product_info.price_suffix=S,h.product_info.cnt=y,h.product_info.preferential_label=x,h.product_info.share_info=i,h.product_info.price_abtest=b,h.product_info.sku_id=A,h.product_info.spu_id=w,h.product_info.send_coupon=R}else if("poi"===t){var U=e||{},E=U.poi_id_str,H=U.name,k=U.pic_url,L=U.label;h.poi_info.poi_id_str=E,h.poi_info.poi_name=H,h.poi_info.poi_picture=k,h.poi_info.poi_label=L,h.poi_info.share_info=i}this.setPopGroupAData(h)},handleShareCard:function(e){var t=(((this.data||{}).activityInfo||{}).sharePopUpExtraInfo||{}).popUpAbtest,a=(e||{}).detail,o=void 0===a?{}:a,i=o.type,r=o.cardInfo;this.setShareCanvas2Data(r,i,t),this.openPopGroupADialog()},changePoi:function(){var e="";try{e=this.data.goodsData.poi.poi_id_str}catch(t){e=""}g({url:"/sub-activity-inner/select-poi/index?poi_id_str=".concat(e||"","&from_page=new-user-coupon")})},setAdaptorDataOfPopGroupA:function(e){var t=e.amount,a=e.couponAmount,o=e.invitedNewUserBonus,i=e.curAvatar,s=e.priceAbtest,d=e.teamId,n=e.roleStatus,u=e.ownerUserType,p=r(r({},this.data.adapterDataOfPopGroupA),b({amount:t,couponAmount:a,curAvatar:i,invitedNewUserBonus:o,priceAbtest:s,teamId:d,roleStatus:n,ownerUserType:u}));this.setData({adapterDataOfPopGroupA:p})}}),e};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-user-coupon/js/share-goods-and-poi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-user-coupon/js/task-tigger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../api/index.js").taskTigger,i={getIncreasedBonusAmount:function(t){var e=this.data.activityInfo.giftInfo.gift.cnt;return"number"!=typeof t||t<=0?e:Number((e+t/100).toFixed(1))},playDialogAnimation:function(){var t=this.selectComponent("#animation-dialog"),e=0;return t&&(t.playRedPacketAnimation(),e=250),e},playTaskModuleAnimation:function(){var t=this.selectComponent("#task-module");t&&t.getRedPacketPosition()},closeTaskModuleAnimation:function(){var t=this;this.setData({startAnimation:!1,firstVistorModule:null},(function(){t.resetTabsHeight()}))},checkShareTaskExist:function(){var t=(this.data||{}).taskModule;if(!t)return!1;var e=t||{},a=e.key,n=e.tasks;return"task"===a&&(!((n||[]).length<=0)&&n.findIndex((function(t){return"share"===t.key}))>=0)},getTaskModuleHeight:function(t){var e=112*t.tasks.length;return"".concat(e+188,"rpx")},finishFirstVisitorDialog:function(){var t=this;return a(e().mark((function a(){var i,r,s,o,u,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n({cityId:t.cityId,teamId:t.pramsTeamId||t.teamId,from:t.from,taskType:"firstVisitor",taskopt:"finish"});case 3:i=e.sent,r=i.amount,s=t.getIncreasedBonusAmount(r),o=t.playDialogAnimation(),u=setTimeout((function(){t.setData({animationDialogVisible:!1,animationDialogDisplayPop:null,"activityInfo.giftInfo.gift.cnt":s}),clearTimeout(u)}),o),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(0),c=e.t0||{},l=c.msg,t.toast({message:l}),t.setData({animationDialogVisible:!1,animationDialogDisplayPop:null});case 15:case"end":return e.stop()}}),a,null,[[0,10]])})))()},finishFirstVisitor:function(){var t=this;return a(e().mark((function a(){var i,r,s,o,u,c,l,m,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n({cityId:t.cityId,teamId:t.pramsTeamId||t.teamId,from:t.from,taskType:"firstVisitor",taskopt:"finish"});case 3:i=e.sent,r=i.overlay,s=i.guideMod,o=i.amount,u=t.getIncreasedBonusAmount(o),c=s?t.getTaskModuleHeight(s):0,l=c?"--task-module-start-height:".concat("308rpx",";--task-module-end-height:").concat(c):"--task-module-start-height:".concat("308rpx",";--task-module-end-height:0"),t.setData({taskModule:s,overlayModule:r,startAnimation:!0,"activityInfo.giftInfo.gift.cnt":u,guideModuleStyle:l},(function(){t.playTaskModuleAnimation()})),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(0),m=e.t0||{},p=m.msg,t.toast({message:p});case 17:case"end":return e.stop()}}),a,null,[[0,13]])})))()},finishFirstShareDialog:function(){var i=this;return a(e().mark((function a(){var r,s,o,u,c,l,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!i.loadingFirstShare){e.next=2;break}return e.abrupt("return");case 2:return i.loadingFirstShare=!0,e.prev=3,e.next=6,n({cityId:i.cityId,teamId:i.pramsTeamId||i.teamId,from:i.from,taskType:"firstShare",taskopt:"finish"});case 6:r=e.sent,s=r.guideMod,o=r.pop,u=r.amount,i.setData({animationDialogDisplayPop:t(t({},o),{},{firstShareAmount:u}),taskModule:s},(function(){i.resetTabsHeight()})),e.next=27;break;case 13:e.prev=13,e.t0=e.catch(3),c=e.t0||{},l=c.code,m=c.msg,e.t1=l,e.next=10===e.t1?19:11===e.t1?21:24;break;case 19:return i.setData({animationDialogVisible:!1,animationDialogDisplayPop:null}),e.abrupt("break",27);case 21:return i.checkShareTaskExist()&&i.toast({message:m}),i.setData({animationDialogVisible:!1,animationDialogDisplayPop:null}),e.abrupt("break",27);case 24:return i.toast({message:m}),i.setData({animationDialogVisible:!1,animationDialogDisplayPop:null}),e.abrupt("break",27);case 27:i.loadingFirstShare=!1;case 28:case"end":return e.stop()}}),a,null,[[3,13]])})))()},startKingKongTask:function(){var t=this;return a(e().mark((function a(){var i,r,s,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n({cityId:t.cityId,teamId:t.pramsTeamId||t.teamId,from:t.from,taskType:"kingkongEntrance",taskopt:"create"});case 3:i=e.sent,r=i.overlay,t.setData({overlayModule:r,showOverlayModule:!!r}),e.next=12;break;case 8:e.prev=8,e.t0=e.catch(0),s=e.t0||{},o=s.msg,t.toast({message:o});case 12:case"end":return e.stop()}}),a,null,[[0,8]])})))()},finishKingKongTaskDialog:function(){var t=this;return a(e().mark((function a(){var i,r,s,o,u,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n({cityId:t.cityId,teamId:t.pramsTeamId||t.teamId,from:t.from,taskType:"kingkongEntrance",taskopt:"finish"});case 3:i=e.sent,r=i.amount,s=t.getIncreasedBonusAmount(r),o=t.playDialogAnimation(),u=setTimeout((function(){t.setData({animationDialogVisible:!1,animationDialogDisplayPop:null,"activityInfo.giftInfo.gift.cnt":s}),clearTimeout(u)}),o),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(0),c=e.t0||{},l=c.msg,t.toast({message:l}),t.setData({animationDialogVisible:!1,animationDialogDisplayPop:null});case 15:case"end":return e.stop()}}),a,null,[[0,10]])})))()}};exports.default=function(t){return Object.assign(t,i),t};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-user-coupon/js/task-tigger.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/new-user-coupon/view_click.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../api/analytics.js"),a=t.event,r=t.manual_pv,i={_lxPv:function(e){r({c_id:e})},_lxViewClick:function(t,r){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=this._getParams();a({event_type:t,val_bid:r,val_lab:e(e({custom:e(e({},n),i)},n),i)})},_getParams:function(){var t=this.data.Lxparams;return e({},t)}};module.exports=function(e){return Object.assign(e.methods,i),e};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/new-user-coupon/view_click.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/shopping-packet/components/process-poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../constants.js"),s={color:"#25C88B"},i={status:3,color:"#CCCCCC"},e={status:0,color:"#37A2EE"},o={status:1,color:"#FFA735"},r=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r={closed:!1,status:"",statusDesc:"",statusColor:""},a=t.status,n=t.closing_tips,c=t.status_desc,l=t.shipping_time_info;if(a===i.status)n?(r.closed=!1,r.status=n,r.statusColor=s.color):(r.closed=!0,r.status=c,r.statusColor=i.color);else if(l){var u=l.reservation_status,d=l.status_content,p=l.desc_content;r.closed=!1,r.status=d,r.statusDesc=p,u===e.status?r.statusColor=e.color:u===o.status&&(r.statusColor=o.color)}else n&&(r.closed=!1,r.status=n,r.statusColor=s.color);return r},a={processPoiList:function(){var s=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=this.data.poiList,a=void 0===o?[]:o;if(0===i.length)return{poiList:[]};var n=e?[]:a;this.originPoiList=e?[]:this.originPoiList||[];var c=getCurrentPages(),l=c[c.length-1],u="";return l&&l.route.indexOf("new-landing")>=0&&(u+="&from=newLanding&teamId=".concat(l.options.teamId||"")),i.forEach((function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(i.name){var e={id:i.id,poi_id_str:i.poi_id_str,routeUrl:"".concat(t.URL_PREFIX,"/pages/restaurant/restaurant?poi_id=").concat(i.id,"&poi_id_str=").concat(i.poi_id_str||"").concat(u),poiImage:i.pic_url,tagImage:i.poi_type_icon,poiName:i.name,score:i.wm_poi_score,monthlySale:{text:i.month_sales_tip},deliveryTime:{text:i.delivery_time_tip},deliveryDistance:{text:i.distance},floorPrice:{text:i.min_price_tip},deliveryFee:{text:i.shipping_fee_tip},originDeliveryFee:i.origin_shipping_fee_tip,isSpecialDelivery:1===i.delivery_type,delivery_type:i.delivery_type,discountList:[],products:i.products,label_info:i.label_info};Object.assign(e,r(i)),n.push(e),s.originPoiList.push(i)}})),{poiList:n}}};module.exports=function(t){return Object.assign(t.methods,a),t};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/shopping-packet/components/process-poi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/shopping-packet/components/view_click.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../api/analytics.js").event,a={_lxViewClick:function(a,i){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=this._getParams();t({event_type:a,val_bid:i,val_lab:{custom:e(e({},r),s)}})},_getParams:function(){var e=this.data,t=e.activityInfo,a=e.baseInfo,i=e.messageid,s=-999,r=-999;return t.teamId?(s="boolean"==typeof t.owner&&t.owner?1:2,r=t.teamLogStatus):(s=1,r=6),{activity_id:a.activityUuid,task_id:t.teamId,progress_state:r,activity_user_type:s,message_id:i}}};module.exports=function(e){return Object.assign(e.methods,a),e};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/shopping-packet/components/view_click.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/spell-lucky/index/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../api/analytics.js"),e=a.event,i=a.manual_pv,_={_lxPv:function(){i({c_id:"c_waimai_e5fu1d10",val_lab:{custom:{g_source:this.g_source||-999}}})},_lxExchangePv:function(){i({c_id:"c_waimai_edt1oyof"})},_lxGoToShareView:function(){var a=this._getParams();e({event_type:"view",val_bid:"b_waimai_hus4a7e2_mv",val_lab:{custom:t({},a)}})},_lxGoToShareClick:function(){var a=this._getParams();e({event_type:"click",val_bid:"b_waimai_hus4a7e2_mc",val_lab:{custom:t({},a)}})},_lxFollowCouponView:function(){var a=this._getParams();e({event_type:"view",val_bid:"b_waimai_bzs6gnqq_mv",val_lab:{custom:t(t({},a),{},{sg_invite_coupon_types:1,button_status:this._getButtonStatus(this.couponStatus)})}})},_lxFollowCouponClick:function(){var a=this._getParams();e({event_type:"click",val_bid:"b_waimai_trfoqqcc_mc",val_lab:{custom:t(t({},a),{},{sg_invite_coupon_types:1,button_status:this._getButtonStatus(this.couponStatus)})}})},_getParams:function(){var t=this.actInfo,a=void 0===t?{}:t,e=-999,i=-999;return a.teamId?(e="boolean"==typeof a.owner&&a.owner?1:2,i=a.teamLogStatus):(e=1,i=6),{activity_id:this.activityUuid,task_id:a.teamId,progress_state:i,activity_user_type:e,message_id:this.message_id}},awardLx:function(a){var i=a.type,_=a.data,o=a.bid;e({event_type:i,val_bid:o,val_lab:t({},_)})},_getButtonStatus:function(t){return"number"==typeof t?t+1:4}};module.exports=function(t){return Object.assign(t,_),t};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/spell-lucky/index/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/spell-lucky/subNotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../common/js/subscribeMessage-cash.js")),n=require("../../api/index.js").cashSubNoticeInfo,i=!1,u=[],c={getQuerySubNoticeInfo:function(){var e=this;return r(t().mark((function r(){var a,c,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=e.data.activityInfo.teamId,c=e.data.activityUuid,t.next=5,n({teamId:a,activityUuid:c});case 5:s=t.sent,o=s.weakUpLimit,i=o,u=[],o||(delete s.weakUpLimit,Object.keys(s).forEach((function(e){s[e]||u.push(e)}))),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(0),console.log(t.t0);case 15:case"end":return t.stop()}}),r,null,[[0,12]])})))()},showAllow:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!i){t.next=2;break}return t.abrupt("return");case 2:return t.prev=2,t.next=5,(0,a.default)("newActivityNotice",{activityUuid:e.data.activityUuid,teamId:e.data.activityInfo.teamId,tmplIds:u});case 5:return t.next=7,e.getQuerySubNoticeInfo();case 7:t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.log(t.t0);case 12:case"end":return t.stop()}}),r,null,[[2,9]])})))()}};module.exports=function(e){return Object.assign(e.methods,c),e};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/spell-lucky/subNotice.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-activity-inner/spell-lucky/view_click.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../api/analytics.js").event,a={_lxViewClick:function(a,i){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=this._getParams();e({event_type:a,val_bid:i,val_lab:{custom:t(t({},r),s)}})},_getParams:function(){var t,e,a=this.data,i=a.activityInfo,s=void 0===i?{}:i,r=a.messageid,n=a.activityUuid,o=a.activityOnTest;t="boolean"==typeof s.owner&&s.owner?1:2,e=s.status;var c="auto"===s.showDynamicExp?0:1;return{activity_id:n,task_id:s.teamId,card_mode:c,progress_state:o?4:e,activity_user_type:o?-999:t,message_id:r}}};module.exports=function(t){return Object.assign(t.methods,a),t};
},{isPage:false,isComponent:false,currentFile:'sub-activity-inner/spell-lucky/view_click.js'});$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'common-dialog-wrap'])
Z([[7],[3,'showClose']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./sub-activity-inner/common-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',1,e,s,gg)
var oX=_n('slot')
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,2,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common-dialog/index.wxml'] = [$gwx5_XC_0, './sub-activity-inner/common-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/common-dialog/index.wxml'] = $gwx5_XC_0( './sub-activity-inner/common-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/common-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/common-dialog/index.js";define("sub-activity-inner/common-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={properties:{show:{type:Boolean,value:!1},readyEvent:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0}},data:{},attached:function(){this.data.readyEvent&&this.triggerEvent("readyEvent")},methods:{closeDialog:function(){this.triggerEvent("closeDialog")}}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/common-dialog/index.js'});require("sub-activity-inner/common-dialog/index.js");$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tips']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./sub-activity-inner/common/components/empty/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/components/empty/index.wxml'] = [$gwx5_XC_1, './sub-activity-inner/common/components/empty/index.wxml'];else __wxAppCode__['sub-activity-inner/common/components/empty/index.wxml'] = $gwx5_XC_1( './sub-activity-inner/common/components/empty/index.wxml' );
	;__wxRoute = "sub-activity-inner/common/components/empty/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/common/components/empty/index.js";define("sub-activity-inner/common/components/empty/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../adapter/index.js").wxAPI.switchTab;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({externalClasses:["my-class"],properties:{tips:{type:String,value:""}},methods:{goToUsePacket:function(){e({url:"/pages/index/index"})}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/common/components/empty/index.js'});require("sub-activity-inner/common/components/empty/index.js");$gwx5_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_2 || [];
function gz$gwx5_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([1,true])
Z([a,[3,'popup-wrapper '],[[2,'?:'],[[7],[3,'isIpx']],[1,'popup-wrapper-ipx'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_2=true;
var x=['./sub-activity-inner/common/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_2_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'view-catch',['catchtouchmove',1,'class',1],[],e,s,gg)
var o4=_n('slot')
_(b3,o4)
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/components/popup/index.wxml'] = [$gwx5_XC_2, './sub-activity-inner/common/components/popup/index.wxml'];else __wxAppCode__['sub-activity-inner/common/components/popup/index.wxml'] = $gwx5_XC_2( './sub-activity-inner/common/components/popup/index.wxml' );
	;__wxRoute = "sub-activity-inner/common/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/common/components/popup/index.js";define("sub-activity-inner/common/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/ipx.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{popStyle:{type:String,value:""},show:{type:Boolean,value:!1,observer:function(e){this.setData({animation:e?"closeAnimationClass":"openAnimationClass"})}}},data:{isIpx:e()},methods:{modalChange:function(){this.triggerEvent("onClose")}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/common/components/popup/index.js'});require("sub-activity-inner/common/components/popup/index.js");$gwx5_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_3 || [];
function gz$gwx5_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'supriseCouponTime']],[3,'isShowCount']])
Z([a,[3,'red-coupon '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'small']],[1,'small'],[1,'']]])
Z([[7],[3,'couponStyle']])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([[6],[[7],[3,'supriseCouponTime']],[3,'countDownTxt']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_3=true;
var x=['./sub-activity-inner/common/components/red-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_3_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,3,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,4,e,s,gg)){h9.wxVkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
_(o6,f7)
}
o6.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/common/components/red-coupon/index.wxml'] = [$gwx5_XC_3, './sub-activity-inner/common/components/red-coupon/index.wxml'];else __wxAppCode__['sub-activity-inner/common/components/red-coupon/index.wxml'] = $gwx5_XC_3( './sub-activity-inner/common/components/red-coupon/index.wxml' );
	;__wxRoute = "sub-activity-inner/common/components/red-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/common/components/red-coupon/index.js";define("sub-activity-inner/common/components/red-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{coupon:{type:Object,value:{}},status:{type:Number,value:0},couponStyle:{type:String,value:""},type:{type:String,value:""},supriseCouponTime:{type:Object,value:{}}},observers:{},data:{},methods:{clickUseNow:function(){this.triggerEvent("clickUseNow")}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/common/components/red-coupon/index.js'});require("sub-activity-inner/common/components/red-coupon/index.js");$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasLoading']])
Z([[9],[[8],'backTop',[[7],[3,'backTop']]],[[8],'bgBarHeight',[[7],[3,'bgBarHeight']]]])
Z([3,'skeleton'])
Z([3,'onClickAddress'])
Z([3,'location-view'])
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z([3,'onLocationComponentAttached'])
Z([1,true])
Z([[2,'||'],[[7],[3,'hasLoading']],[[6],[[7],[3,'error']],[3,'show']]])
Z([[7],[3,'locName']])
Z([[2,'?:'],[[7],[3,'navTextIsWhite']],[1,'new-comer'],[1,'new-comer-black']])
Z([[7],[3,'locationInit']])
Z([[2,'+'],[[7],[3,'locWidth']],[1,'px']])
Z([3,'dj-f0523221169493bb'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasLoading']]],[[2,'!'],[[6],[[7],[3,'error']],[3,'show']]]])
Z([3,'new-comer-container'])
Z([[7],[3,'cross_line_info']])
Z([[2,'||'],[[6],[[7],[3,'major_products']],[3,'length']],[[6],[[7],[3,'hotsale_products']],[3,'length']]])
Z([3,'gift-first'])
Z(z[19])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'icon',[1,'https://p0.meituan.net/ingee/b82af8f15f3bb27927fa65951990b40c7340.png']],[[8],'title',[[2,'?:'],[[6],[[7],[3,'major_products']],[3,'length']],[[7],[3,'marjor_products_title']],[[7],[3,'hotsale_products_title']]]]],[[8],'stickyTop',[[2,'+'],[[7],[3,'bgBarHeight']],[[7],[3,'backTop']]]]],[[8],'showSticky',[[2,'&&'],[[7],[3,'isFirstGiftSticky']],[[2,'!'],[[7],[3,'isSecondGiftSticky']]]]]],[[8],'showCoupon',[1,false]]],[[8],'isShowGift1CountDown',[[7],[3,'isShowGift1CountDown']]]],[[8],'countDownHours',[[7],[3,'gift1CountDownHours']]]],[[8],'countDownMinutes',[[7],[3,'gift1CountDownMinutes']]]],[[8],'countDownSeconds',[[7],[3,'gift1CountDownSeconds']]]])
Z([3,'gift-title'])
Z([[6],[[7],[3,'major_products']],[3,'length']])
Z([[9],[[9],[[9],[[8],'list',[[7],[3,'major_products']]],[[8],'module_type',[1,1]]],[[8],'ids_length',[[7],[3,'major_products_number']]]],[[8],'showMoreLab',[[7],[3,'showMoreLab']]]])
Z([3,'product-list'])
Z([[6],[[7],[3,'hotsale_products']],[3,'length']])
Z(z[23])
Z([[9],[[9],[[9],[[8],'list',[[7],[3,'hotsale_products']]],[[8],'module_type',[1,2]]],[[8],'ids_length',[[7],[3,'hotsale_products_number']]]],[[8],'showMoreLab',[[7],[3,'showMoreLab']]]])
Z(z[25])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'newUserCoupon']],[1,0]],[[6],[[7],[3,'normal_products']],[3,'length']]],[[6],[[7],[3,'recomendPoiList']],[3,'length']]])
Z([3,'gift-second'])
Z(z[31])
Z([[9],[[9],[[9],[[9],[[9],[[8],'icon',[[2,'?:'],[[2,'||'],[[6],[[7],[3,'major_products']],[3,'length']],[[6],[[7],[3,'hotsale_products']],[3,'length']]],[1,'https://p0.meituan.net/ingee/23aaf9a8293a95ba4d065aa913f9d5a97938.png'],[1,'https://p0.meituan.net/ingee/9c78f30038f4cefbf73d0a78166b26fb10396.png']]],[[8],'title',[[2,'?:'],[[2,'||'],[[6],[[7],[3,'newUserCoupon']],[1,0]],[[6],[[7],[3,'normal_products']],[3,'length']]],[[7],[3,'normal_products_title']],[[7],[3,'poiTitle']]]]],[[8],'stickyTop',[[2,'+'],[[7],[3,'bgBarHeight']],[[7],[3,'backTop']]]]],[[8],'showSticky',[[2,'&&'],[[2,'!'],[[7],[3,'isFirstGiftSticky']]],[[7],[3,'isSecondGiftSticky']]]]],[[8],'showCoupon',[1,true]]],[[8],'coupon',[[6],[[7],[3,'newUserCoupon']],[1,0]]]])
Z(z[22])
Z([[6],[[7],[3,'normal_products']],[3,'length']])
Z([[9],[[9],[[9],[[8],'list',[[7],[3,'normal_products']]],[[8],'module_type',[1,3]]],[[8],'ids_length',[[7],[3,'normal_products_number']]]],[[8],'showMoreLab',[[7],[3,'showMoreLab']]]])
Z(z[25])
Z([[6],[[7],[3,'recomendPoiList']],[3,'length']])
Z([[2,'||'],[[6],[[7],[3,'newUserCoupon']],[1,0]],[[6],[[7],[3,'normal_products']],[3,'length']]])
Z([3,'onClickPoiItem'])
Z([3,'onPoiListItemShow'])
Z([3,'onProductItemClick'])
Z([3,'onProductItemShow'])
Z([[7],[3,'recomendPoiList']])
Z([[7],[3,'poiListHasUpdate']])
Z([[7],[3,'cartKeys']])
Z(z[8])
Z([[9],[[8],'rule_content',[[7],[3,'rule_content']]],[[8],'showRule',[[7],[3,'showRule']]]])
Z([3,'rule-modal'])
Z(z[49])
Z([[7],[3,'showRule']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'rule_content']],[[6],[[7],[3,'rule_content']],[3,'title']]],[[7],[3,'showRule']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'rule_content']],[3,'ruleList']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[22])
Z([3,'gift-content'])
Z([[7],[3,'isShowGift1CountDown']])
Z([[9],[[9],[[8],'countDownHours',[[7],[3,'countDownHours']]],[[8],'countDownMinutes',[[7],[3,'countDownMinutes']]]],[[8],'countDownSeconds',[[7],[3,'countDownSeconds']]]])
Z([3,'gift1-countdown'])
Z([[2,'&&'],[[7],[3,'showCoupon']],[[7],[3,'coupon']]])
Z([3,'b_waimai_baopincoupon_mv'])
Z([3,'height:100%'])
Z([[6],[[7],[3,'coupon']],[3,'lab']])
Z([3,'coupon'])
Z([[12],[[6],[[7],[3,'exp']],[3,'isNewStyle']],[[5],[[6],[[7],[3,'coupon']],[3,'exp_info']]]])
Z([3,'getNewUserCoupon'])
Z([[7],[3,'coupon']])
Z([3,'new-comer-page'])
Z([3,'gift-title-sticky'])
Z([a,[3,'top: '],[[2,'?:'],[[7],[3,'showSticky']],[[7],[3,'stickyTop']],[[2,'-'],[1,500]]],[3,'px;']])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z([3,'new-comer-top'])
Z(z[25])
Z([3,'product-list-container'])
Z([[7],[3,'list']])
Z([[2,'?:'],[[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'module_type']]]],[1,3]],[1,'b_waimai_substitute_mv'],[1,'b_waimai_baopin_mv']])
Z(z[56])
Z([[7],[3,'module_type']])
Z(z[65])
Z([a,[3,'item-'],z[56]])
Z([[6],[[7],[3,'item']],[3,'lab']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[56])
Z(z[54])
Z([3,'item.id'])
Z([[9],[[9],[[8],'product',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'module_type',[[7],[3,'module_type']]]])
Z([[2,'+'],[1,'product-row-'],[[7],[3,'module_type']]])
Z(z[95])
Z([3,'b_waimai_checkmore_mv'])
Z(z[91])
Z([3,'height:100%;width:100%'])
Z([[6],[[7],[3,'showMoreLab']],[[7],[3,'module_type']]])
Z(z[91])
Z([[2,'>'],[[7],[3,'ids_length']],[[6],[[7],[3,'list']],[3,'length']]])
Z(z[62])
Z([3,'gift1-countdown-container'])
Z([[7],[3,'countDownHours']])
Z([[7],[3,'countDownMinutes']])
Z([[7],[3,'countDownSeconds']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./sub-activity-inner/new-comer-new/index.wxml','./template/product-item.wxml','./template/skeleton.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["rule-modal"]=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var b=x[0]+':rule-modal'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,51,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,57,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,55,fE,e,s,gg,oD,'item','index','{{index}}')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gift-title"]=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var b=x[0]+':gift-title'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',59,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,60,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=_oz(z,62,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,61,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],1,5764)
}
var oD=_v()
_(oB,oD)
if(_oz(z,63,e,s,gg)){oD.wxVkey=1
var cI=_mz(z,'lx-expose',['bid',64,'fixStyle',1,'lab',2,'uniqueKey',3],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,68,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'new-comer-coupon',['bind:getNewUserCoupon',69,'newUserCoupon',1,'type',2],[],e,s,gg)
_(oJ,lK)
}
else{oJ.wxVkey=2
}
oJ.wxXCkey=1
oJ.wxXCkey=3
_(oD,cI)
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
var aL=_mz(z,'view',['class',72,'style',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,74,e,s,gg)){tM.wxVkey=1
var bO=_v()
_(tM,bO)
var oP=_oz(z,76,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,75,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,7079)
}
var eN=_v()
_(aL,eN)
if(_oz(z,77,e,s,gg)){eN.wxVkey=1
var fS=_mz(z,'lx-expose',['bid',78,'fixStyle',1,'lab',2,'uniqueKey',3],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,82,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'coupon-new-user',['bind:onClickNewUserCoupon',83,'newUserCouponTip',1,'posType',2],[],e,s,gg)
_(cT,hU)
}
else{cT.wxVkey=2
}
cT.wxXCkey=1
cT.wxXCkey=3
_(eN,fS)
}
tM.wxXCkey=1
eN.wxXCkey=1
eN.wxXCkey=3
_(r,aL)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["product-list"]=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var b=x[0]+':product-list'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',87,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'lx-expose',['bid',89,'data-index',1,'data-module',2,'fixStyle',3,'id',4,'lab',5,'uniqueKey',6],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,100,cF,fE,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,99,cF,fE,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,8616)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,88,oD,e,s,gg,xC,'item','index','')
var eN=_mz(z,'lx-expose',['bid',102,'data-module',1,'fixStyle',2,'lab',3,'uniqueKey',4],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,107,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(oB,eN)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gift1-countdown"]=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var b=x[0]+':gift1-countdown'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-comer-new/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',109,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,110,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,111,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,112,e,s,gg)){fE.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var cAB=e_[x[0]].i
var oBB=e_[x[0]].j
_ai(cAB,x[1],e_,x[0],1,1)
_ai(cAB,x[2],e_,x[0],1,45)
_ic(x[3],e_,x[0],e,s,r,gg);
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
var tEB=_v()
_(lCB,tEB)
var eFB=_oz(z,2,e,s,gg)
var bGB=_gd(x[0],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[0],1,184)
}
var xIB=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oJB=_mz(z,'location',['backgroundStyle',5,'bind:onGetLocation',1,'bind:onLocationComponentAttached',2,'hideComponent',3,'hideLoc',4,'locName',5,'locStyle',6,'locationInit',7,'maxWidth',8,'sceneToken',9],[],e,s,gg)
_(xIB,oJB)
_(r,xIB)
var aDB=_v()
_(r,aDB)
if(_oz(z,15,e,s,gg)){aDB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',16,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,17,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,18,e,s,gg)){hMB.wxVkey=1
var cOB=_mz(z,'view',['class',19,'id',1],[],e,s,gg)
var aRB=_v()
_(cOB,aRB)
var tSB=_oz(z,22,e,s,gg)
var eTB=_gd(x[0],tSB,e_,d_)
if(eTB){
var bUB=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
aRB.wxXCkey=3
eTB(bUB,bUB,aRB,gg)
gg.f=cur_globalf
}
else _w(tSB,x[0],1,2531)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,23,e,s,gg)){oPB.wxVkey=1
var oVB=_v()
_(oPB,oVB)
var xWB=_oz(z,25,e,s,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],1,3034)
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,26,e,s,gg)){lQB.wxVkey=1
var cZB=_v()
_(lQB,cZB)
if(_oz(z,27,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(lQB,h1B)
var o2B=_oz(z,29,e,s,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],1,3331)
cZB.wxXCkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(hMB,cOB)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,30,e,s,gg)){oNB.wxVkey=1
var l5B=_mz(z,'view',['class',31,'id',1],[],e,s,gg)
var e8B=_v()
_(l5B,e8B)
var b9B=_oz(z,34,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],1,3617)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,35,e,s,gg)){a6B.wxVkey=1
var oBC=_v()
_(a6B,oBC)
var fCC=_oz(z,37,e,s,gg)
var cDC=_gd(x[0],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[0],1,4134)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,38,e,s,gg)){t7B.wxVkey=1
var oFC=_v()
_(t7B,oFC)
if(_oz(z,39,e,s,gg)){oFC.wxVkey=1
}
var cGC=_mz(z,'poi-list',['bind:onClickPoiItem',40,'bind:onPoiListItemShow',1,'bind:onProductItemClick',2,'bind:onProductItemShow',3,'poiList',4,'poiListHasUpdate',5,'selectedGoods',6,'useDynamicTag',7],[],e,s,gg)
_(t7B,cGC)
oFC.wxXCkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
t7B.wxXCkey=3
_(oNB,l5B)
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
oNB.wxXCkey=3
_(aDB,fKB)
var oHC=_v()
_(aDB,oHC)
var lIC=_oz(z,49,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],1,4840)
}
lCB.wxXCkey=1
aDB.wxXCkey=1
aDB.wxXCkey=3
cAB.pop()
cAB.pop()
oBB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-comer-new/index.wxml'] = [$gwx5_XC_4, './sub-activity-inner/new-comer-new/index.wxml'];else __wxAppCode__['sub-activity-inner/new-comer-new/index.wxml'] = $gwx5_XC_4( './sub-activity-inner/new-comer-new/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-comer-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-comer-new/index.js";define("sub-activity-inner/new-comer-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default;require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../adapter/index.js"),i=t(require("../../new_components/poi-list/process-poi-data.js")),a=t(require("../../components/cart/cart-manager/index.js")),s=t(require("../../utils/business/errorInfoReport.js")),c=require("../../components/cart/cart-ui/js/submit.js"),u=t(require("./log.js")),d=require("../../utils/timeTool.js"),l=require("../../api/index.js"),p=t(require("../../pages/base.js")),f=require("./parse-new-user.js"),h=t(require("../../utils/throttle.js")),_=require("../../api/analytics.js").event,g=require("../../utils/mix.js"),m=require("../../weapp-redux/index.js").connect,w=n.wxAPI.navigateTo,v=n.wxAPI.switchTab,x=n.wxAPI.navigateBack,C=(n.wxAPI.redirectTo,function(t,e){return new RegExp("^(".concat(t,")")).test(e)}),b={comerData:{},data:{locationInit:!1,showRule:!1,cross_line_info:null,bg_info:{},newUserCoupon:[],marjor_products_title:"",hotsale_products_title:"",normal_products_title:"",major_products:[],hotsale_products:[],normal_products:[],hasLoading:!0,isShowGift1CountDown:!1,gift1CountDownHour:"",gift1CountDownMin:"",gift1CountDownSec:"",navTextIsWhite:!0},gitf1CountDown:0,isInitAfterGetLocation:!0,hasLoadedCommerData:!1,onLoad:function(t){this.setBackPos(),this.args=t,n.eventBus.on("user:login",this.init)},onShow:function(){this._lxPV(),this.orderRiskVerfy(),this.isInitAfterGetLocation||this.init()},onHide:function(){this.isInitAfterGetLocation=!1},onUnload:function(){n.eventBus.off("user:login",this.init),d.interval.clearInterval(this.countNewUserCouponTimer),this._cancelTimeCountDown()},onLocationComponentAttached:function(){this.onContinueLoad()},getReconmendPoi:function(){var t=this;return r(o().mark((function e(){var r,n,a,s,c,u,d,p;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.args,n=r.category_code,a=r.second_category_type,e.next=3,(0,l.getNewComerRecomendPoi)({category_code:n,second_category_type:a});case 3:s=e.sent,c=s.pois,u=s.title,d=s.extra_info,t.recomendPoiExtra=d,p=[],(c||[]).forEach((function(t){var e=t.json_data;p.push(e)})),t.setData({recomendPoiList:(0,i.default)(p).poiList,poiTitle:u&&u.json_data&&u.json_data.title},(function(){t.getAllModuleHeight()}));case 11:case"end":return e.stop()}}),e)})))()},getModuleRect:function(t){return new Promise((function(e,o){var r=wx.createSelectorQuery();try{r.select("#".concat(t)).boundingClientRect(),r.selectViewport().scrollOffset(),r.exec((function(t){e(t)}))}catch(t){o(t)}}))},getAllModuleHeight:function(){var t=this;setTimeout(r(o().mark((function e(){var r;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([t.getModuleRect("gift-first"),t.getModuleRect("gift-second")]);case 2:r=e.sent,t.firstGiftTop=r[0][0]?r[0][0].top+(t.scrollTop||0):0,t.secondGiftTop=r[1][0].top+t.getGiftSecondStickyDiff()+(t.scrollTop||0);case 5:case"end":return e.stop()}}),e)}))))},onNavbarHeightConfirm:function(t){var e=t.detail.height,o=wx.getWindowInfo().windowHeight;this.setData({contentHeight:rpxTranslate(Number(o),"rpx")-480,contentTopDistance:480-rpxTranslate(Number(e),"rpx")})},getGiftSecondStickyDiff:function(){return this.data.newUserCoupon?40:0},getNewUserCoupon:function(){var t=this;return r(o().mark((function r(){var i,a,s,c,u,d,p,f,h,_,g,m,w,v,x,C,b;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(o.prev=0,i=t.data.newUserCoupon[0],a=i.coupon_status,s=i.activity_id,c=i.coupon_id,u=i.coupon_id_str,d=i.coupon_type,p=i.coupon_pool_id,f=i.extra_data,h=i.lab,_=(0,n.getStore)().getState(),_.user.token){o.next=6;break}return(0,n.Login)(),o.abrupt("return");case 6:if(t._lxGetCoupon("click","b_waimai_baopincoupon_mc",h),0!==a){o.next=17;break}return o.next=10,(0,l.getThisCoupon)({activity_id:s,coupon_id:c,coupon_id_str:u,coupon_type:d,coupon_pool_id:p,extra_data:f});case 10:g=o.sent,t.toast({message:"领取成功"}),m=t.data.newUserCoupon[0].exp_info||{},w=m.randomMoneyCouponGroup,v=["A","B","C","D"].includes(w),(x=[1,2,3,4,5,6,7,8,5].sort((function(){return.5-Math.random()}))).push(g.coupon_value),t.setData({"newUserCoupon[0]":e(e(e({},t.data.newUserCoupon[0]),g),{},{countTime:g.etime-Math.floor((new Date).valueOf()/1e3),scrollAnimation:{show:v,valueData:x}})},(function(){t.newUserCouponCountDown()}));case 17:o.next=26;break;case 19:o.prev=19,o.t0=o.catch(0),o.t0.code,C=o.t0.message,(b=o.t0.data)&&b.ext_info&&3===b.ext_info.coupon_error_code&&t.setData({"newUserCoupon[0].coupon_status":4}),t.toast({message:C||"网络异常，请稍后重试！"});case 26:case"end":return o.stop()}}),r,null,[[0,19]])})))()},onPageScroll:(0,h.default)((function(t){var e=t.scrollTop,o=this.firstGiftTop,r=this.secondGiftTop,n=this.data,i=n.bgBarHeight,a=n.backTop;this.scrollTop=e;var s=e+(i+a),c=e>=30;Boolean(this.data.navVisible)!==Boolean(c)&&this.setData({navVisible:c});var u=!1,d=!1;this.isNumber(r)&&s>=r?d=!0:this.isNumber(o)&&s>=o&&(u=!0),Boolean(this.data.isFirstGiftSticky)===Boolean(u)&&Boolean(this.data.isSecondGiftSticky)===Boolean(d)||this.setData({isFirstGiftSticky:u,isSecondGiftSticky:d})}),10),isNumber:function(t){return"number"==typeof t},onGetLocation:function(){this.isInitAfterGetLocation=!0,this.init()},init:function(){var t=this;return r(o().mark((function r(){var n,i,a,s,c,u,d;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return t.data.error.show&&(t.setData({hasLoading:!0}),t.error(!1)),t.hasLoadedCommerData&&wx.showLoading(),o.prev=2,n=t.args||{},i=n.category_code,a=n.second_category_type,s=n.source_id,c=n.spu_id,u=n.poi_id_str,o.next=6,(0,l.newComer)({category_code:i,second_category_type:a,source_id:s,spu_id:c,poi_id_str:u});case 6:(d=o.sent).bg_info&&d.bg_info.top_bar_logo?(t.hasLoadedCommerData=!0,t.comerData=d,t.metricsFMP(e({},(0,f.parseNewComerData)(d,{source_id:t.args.source_id})),{key:"fst"},(function(){t.getReconmendPoi(),t.newUserCouponCountDown(),t.startGift1CountDown(),t.anchorIfNeed(),"1023"===s&&t.setData({navTextIsWhite:!1})}))):t.error({message:"未能获取到您附近的店铺信息，请切换定位重试",textOK:"切换定位",ok:function(){w({url:"/pages/loc-select/loc-select"})},countDown:0}),t.hideLoading(),d.cross_line_info&&t._lx_crossLine("view","b_waimai_ehbxz43y_mv"),o.next=16;break;case 12:o.prev=12,o.t0=o.catch(2),t.error({message:"网络异常，请稍后重试！",textOK:"重新加载",ok:function(){t.init()},countDown:0}),t.hideLoading();case 16:case"end":return o.stop()}}),r,null,[[2,12]])})))()},newUserCouponCountDown:function(){var t=this;d.interval.clearInterval(this.countNewUserCouponTimer);var e=this.data.newUserCoupon[0];if(e&&!(e.countTime<=0)&&1===e.coupon_status){var o=e.countTime;this.countNewUserCouponTimer=d.interval.setInterval((function(){o>0?(o-=1,t.setData({"newUserCoupon[0].countTime":o})):d.interval.clearInterval(t.countNewUserCouponTimer)}),1e3)}},onListItemClicked:function(t){var e=t.currentTarget.dataset,o=e.module,r=e.index,n=this.data,i=n.major_products,a=n.hotsale_products,s=n.normal_products,c=null;if(1===o&&(c=i),2===o&&(c=a),3===o&&(c=s),c){var u=c[r].lab;_({event_type:"click",val_bid:3===o?"b_waimai_substitute_mc":"b_waimai_baopin_mc",val_lab:u})}},hideLoading:function(){this.setData({hasLoading:!1}),this.loading(!1),wx.hideLoading()},navBack:function(){try{var t=getCurrentPages();if(t&&t.length>1)x();else v({url:"/pages/index/index"})}catch(t){}},onOpenRule:function(){this.setData({showRule:!this.data.showRule,rule_content:this.parseRuleText(this.comerData.rule_content)}),this.data.showRule&&this._ruleClick()},parseRuleText:function(t){if(!t)return"";try{var e="",o=[];return(t.split(/<\/?title>|\n/g)||[]).forEach((function(t){!e&&t?e=t:t&&o.push(t)})),{title:e,ruleList:o}}catch(t){return{}}},onContinueLoad:function(){var t=this;this.setData({locationInit:!0},(function(){t.setData({locationInit:!1})}))},showMore:function(t){var e=this;return r(o().mark((function r(){var n,i,a,s,c,u,d,p,h,_,g,m,w;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return wx.showLoading(),n=t.currentTarget||{},i=n.dataset.moduleType,o.prev=2,a={1:e.data.marjorStid,2:e.data.hotsaleStid,3:e.data.normalStid},c=(s={1:{fieldName:"major_products",pageSize:3},2:{fieldName:"hotsale_products",pageSize:6},3:{fieldName:"normal_products",pageSize:6}})[i].fieldName,u=s[i].pageSize,d=e.data[c].length,p=e.comerData[c]||{},h=p.ids,_={module_type:i,ids:h.slice(d,d+u).join(",")},e._lx_showMore("b_waimai_checkmore_mc","click",i,e.args.source_id),o.next=13,(0,l.getNewComerProduct)(_);case 13:g=o.sent,wx.hideLoading(),m=(0,f.parseList)(g,i,{source_id:e.args.source_id,strategy_id:a[i],has_new_product:e.data.has_new_product}),w={},m.forEach((function(t,e){w["".concat(c,"[").concat(e+d,"]")]=t})),e.setData(w,(function(){e.getAllModuleHeight()})),o.next=25;break;case 21:o.prev=21,o.t0=o.catch(2),wx.hideLoading(),408!==o.t0.code&&e.toast({message:"网络异常，请稍后重试！"});case 25:case"end":return o.stop()}}),r,null,[[2,21]])})))()},onClickAddress:function(){wx.pageScrollTo({scrollTop:0,duration:0,fail:function(t){console.log("滚动失败",t)},success:function(t){console.log("滚动成功",t)}}),this.setData({isFirstGiftSticky:!1,isSecondGiftSticky:!1}),this._lxSwitchAddress()},onCrossTap:function(){try{var t=getCurrentPages();if(t.length>1)for(var e=t.length-2;e>-1;--e){var o=t[t.length-1]||{};if("index"===o.pageName||-1!==o.__route__.indexOf("pages/index"))break}}catch(t){}var r,n=this.comerData.cross_line_info.jump_scheme;this._lx_crossLine("click","b_waimai_ehbxz43y_mc"),r=n,["/pages/index/index","/pages/orders/orders","/pages/mine/mine"].some((function(t){return C(t,r)}))?v({url:n}):w({url:n,notNeedAdapter:!1})},setBackPos:function(){var t=wx.getMenuButtonBoundingClientRect(),e=t.top,o=t.height,r=t.left;this.setData({backTop:(o-22)/2+e-3,bgBarHeight:o,locWidth:r-230})},orderRiskVerfy:function(){var t=this;return r(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,n.Yoda)("risk-notify");case 3:e.next=8;break;case 5:e.prev=5,e.t0=e.catch(0),t.toast({message:(e.t0||{}).message});case 8:case"end":return e.stop()}}),e,null,[[0,5]])})))()},getPreviewParams:function(t,e){var o=t.poi_id,r=t.poi_id_str,n=t.spu_id,i=t.sku_id,a=t.attrs,s=t.sku_type,c=[{spu_id:n,id:i,count:1,attrs:(a||[]).map((function(t){return t.id})),cart_id:0,activity_tag:"discount"}],u=null;return 2===s&&(u=JSON.stringify({activity_operation_site:3})),{from:"new-comer",poiId:o,poi_id_str:r,foodlist:c,touchPoint:e,extraData:{wm_poi_id:o,poi_id_str:r,business_type:3,preview_order_callback_info:u,act_page_code:this.comerData.act_page_code},afterPreviewFail:this.afterPreviewFail.bind(this),needLoadingImmediate:!0}},afterPreviewFail:function(t){var e=t.code,o=t.message;this.alert({message:o||"未知错误 ".concat(e),ok:function(){}}),504!==e&&(e?s.default.raptorSetMetric("go-to-settlement-api-fail",1,{code:e,message:o,file:"new-comer-new",cartError:JSON.stringify(this.cartErrMsg||{})}):s.default.catReport("go-to-settlement-fail",JSON.stringify({code:e,message:o,cartError:this.cartErrMsg,errorFrom:"src-work/sub-activity-inner/new-comer-new/index.js"})))},getProductByModule:function(t,e){var o=this.data,r=o.major_products,n=o.hotsale_products,i=o.normal_products;return 1===Number(t)?r[e]:2===Number(t)?n[e]:3===Number(t)?i[e]:null},onClickGoUse:function(t){var e=t.currentTarget.dataset,o=e.module,r=e.index,n=t.detail,i=n.x,a=n.y,s=this.getProductByModule(o,r);if(s){var c=s.id,u=s.poi_id_str,d=s.recommendList[0],l=d.attrs,p=d.id,f=d.sku_type,h={poi_id:c,poi_id_str:u,spu_id:p,sku_id:d.sku.id,attrs:l,sku_type:f};this.onListItemClicked(t),1!==Number(o)&&2!==Number(o)||this.goPreview(h,{x:i,y:a}),3===Number(o)&&this.goFood(h)}},goFood:function(t){var e=t.poi_id,o=t.poi_id_str,r=t.spu_id;w({url:"/pages/restaurant/restaurant?poi_id=".concat(e,"&poi_id_str=").concat(o,"&spu_id=").concat(r)})},hasLogin:function(){var t=this.data.hasLogin;return!!t||((0,n.Login)({type:1}),!1)},goPreview:function(t,e){var n=this;return r(o().mark((function r(){var i;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(n.hasLogin()){o.next=2;break}return o.abrupt("return");case 2:return i=n.getPreviewParams(t,e),o.next=5,n.previewSubmit(i);case 5:case"end":return o.stop()}}),r)})))()},startGift1CountDown:function(){var t=this;this._cancelTimeCountDown();var e=(this.args||{}).gift1EndTimestamp;if(e)if(isNaN(e))this._reportCountCountError(1,"gift1EndTimestamp is NaN",this.args);else if(e<=0)this._reportCountCountError(3,"gift1EndTimestamp <= 0",this.args);else{var o=e-Date.now()/1e3;o>86400?this._reportCountCountError(2,"gift1Countdown is > 24 * 60 * 60",this.args):(o<=0&&(o=0),this.gift1CountDown=Math.ceil(o),this.timer=d.interval.setInterval((function(){if(t.gift1CountDown&&t.gift1CountDown>0){t.gift1CountDown-=1;var e=t.gift1CountDown,o=(0,d.timeCheck)(Math.floor(e/60/60)),r=(0,d.timeCheck)(Math.floor(e/60%60)),n=(0,d.timeCheck)(Math.floor(e%60));t.setData({isShowGift1CountDown:!0,gift1CountDownHours:"".concat(o),gift1CountDownMinutes:"".concat(r),gift1CountDownSeconds:"".concat(n)})}else t._cancelTimeCountDown(),t.setData({isShowGift1CountDown:!1})}),1e3))}},_cancelTimeCountDown:function(){d.interval.clearInterval(this.timer),this.timer=null},_reportCountCountError:function(t,e,o){s.default.raptorSetMetric("wxapp-new-comer-new-error",1,{code:t,message:e,file:"new-comer-new",cartError:JSON.stringify(o||{})})},anchorIfNeed:function(){var t=this.args||{},e=t.spu_id,o=t.poi_id_str;if(e&&o){var r=this.data.hotsale_products;if(Array.isArray(r)&&r.length>0){var n=r[0];Array.isArray(n.recommendList)&&n.recommendList.length>0&&n.recommendList[0]&&"".concat(n.recommendList[0].id)==="".concat(e)&&this._scrollTo(".hotsale-products-title")}}},_scrollTo:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:200;t&&wx.createSelectorQuery().select(t).boundingClientRect((function(t){if(t){var r=e.data,n=r.bgBarHeight,i=r.backTop;wx.pageScrollTo({scrollTop:t.top-(n+i),duration:o})}})).exec()}};(0,n.InitPage)(g((0,p.default)(b),m((function(t){var e={};Object.keys(a.default.carts).forEach((function(t){var o=a.default.carts[t],r=o.poiId,n=o.poi_id_str;e[r]=a.default.carts[t].foodCount,e[n]=a.default.carts[t].foodCount}));var o=t.user.token,r=t.recipient.address;return{cartKeys:e,locName:r,hasLogin:!!o}})),c.submitForPage,u.default));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-comer-new/index.js'});require("sub-activity-inner/new-comer-new/index.js");$gwx5_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_5 || [];
function gz$gwx5_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_5=true;
var x=['./sub-activity-inner/new-comer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-comer/index.wxml'] = [$gwx5_XC_5, './sub-activity-inner/new-comer/index.wxml'];else __wxAppCode__['sub-activity-inner/new-comer/index.wxml'] = $gwx5_XC_5( './sub-activity-inner/new-comer/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-comer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-comer/index.js";define("sub-activity-inner/new-comer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../utils/param.js"),i=e.wxAPI.redirectTo,n={autoGoNew:function(e){i({url:"".concat("/sub-activity-inner/new-comer-new/index","?").concat((0,t.setQueryStringNew)(e))})},onLoad:function(e){this.autoGoNew(e)}};(0,e.InitPage)(n);
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-comer/index.js'});require("sub-activity-inner/new-comer/index.js");$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-bg'])
Z([[6],[[7],[3,'newuserBubbleInfo']],[3,'bubbleText']])
Z([[7],[3,'coupon']])
Z([3,'width: 654rpx'])
Z([1,1])
Z([[7],[3,'supriseCouponTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./sub-activity-inner/new-landing/coupon-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var oNC=_n('view')
_rz(z,oNC,'class',0,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,1,e,s,gg)){xOC.wxVkey=1
}
var oPC=_mz(z,'red-coupon',['coupon',2,'couponStyle',1,'status',2,'supriseCouponTime',3],[],e,s,gg)
_(oNC,oPC)
xOC.wxXCkey=1
_(r,oNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-landing/coupon-tip/index.wxml'] = [$gwx5_XC_6, './sub-activity-inner/new-landing/coupon-tip/index.wxml'];else __wxAppCode__['sub-activity-inner/new-landing/coupon-tip/index.wxml'] = $gwx5_XC_6( './sub-activity-inner/new-landing/coupon-tip/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-landing/coupon-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-landing/coupon-tip/index.js";define("sub-activity-inner/new-landing/coupon-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../api/analytics.js").event,a={properties:{supriseCouponTime:{type:Object,value:{}},coupon:{type:Object,value:{}},newuserBubbleInfo:{type:Object,value:{}},status:{type:Number,value:0},from:{type:String,value:""},Lxparams:{type:Object,value:{}}},data:{},ready:function(){this.__viewLog()},methods:{__viewLog:function(){try{t({event_type:"view",val_bid:"b_waimai_y2xvt0hq_mv",val_lab:{cancel_from:this.data.from,custom:e({cancel_from:this.data.from},this.data.Lxparams)}}),console.log("__viewLog 埋点成功")}catch(e){console.log("__viewLog 埋点失败",e)}}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(a);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-landing/coupon-tip/index.js'});require("sub-activity-inner/new-landing/coupon-tip/index.js");$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([[2,'&&'],[[7],[3,'goodsMsg']],[[2,'==='],[[6],[[7],[3,'goodsMsg']],[3,'newUserPageStyle']],[1,'dacu']]])
Z([3,'coupon-container'])
Z([3,'https://p0.meituan.net/ingee/7a021f245fbf630dcd0a14db92b7fcea895.png'])
Z([3,'onNavbarHeightConfirm'])
Z([3,'width: 750rpx; height: 146rpx; position: absloute; left:0;top:0'])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[7],[3,'navVisible']],[[2,'+'],[[2,'+'],[1,'background-image: url('],[[2,'||'],[[6],[[7],[3,'goodsMsg']],[3,'headPicUrl']],[1,'https://p0.meituan.net/travelcube/59f50b0705140bc4e932c0fe5e96b237213488.png']]],[1,');background-size: 100% auto;background-repeat: no-repeat']],[1,'background:transparent']]])
Z([3,'true'])
Z([3,''])
Z([3,'display: none'])
Z([3,'dacu-content'])
Z([a,[3,'margin-top: '],[[2,'||'],[[2,'-'],[[7],[3,'contentTopDistance']],[1,20]],[1,266]],[3,'rpx;background-color: '],[[6],[[7],[3,'newerCoupon']],[3,'background_color']],[3,';min-height: '],[[7],[3,'contentHeight']],[3,'rpx']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'poiMap',[[7],[3,'poiMap']]],[[8],'currCouponTabIndex',[[7],[3,'currCouponTabIndex']]]],[[8],'stickyTop',[[7],[3,'navBarHeight']]]],[[8],'isCouponTabSticky',[[7],[3,'isCouponTabSticky']]]],[[8],'tabContentToCenterLeft',[[7],[3,'tabContentToCenterLeft']]]],[[8],'selsectedCoupon',[[7],[3,'selsectedCoupon']]]],[[8],'recomendPoi',[[6],[[6],[[7],[3,'goodsMsg']],[3,'couponArea']],[3,'recommondPoi']]]],[[8],'list',[[2,'||'],[[6],[[6],[[7],[3,'goodsMsg']],[3,'couponArea']],[3,'couponList']],[[4],[[5]]]]]])
Z([3,'coupon-tab'])
Z([3,'poi-content'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'poiMap',[[7],[3,'poiMap']]],[[8],'isMultCoupon',[[6],[[6],[[6],[[7],[3,'goodsMsg']],[3,'couponArea']],[3,'couponList']],[3,'length']]]],[[8],'currCouponTabIndex',[[7],[3,'currCouponTabIndex']]]],[[8],'currpoiContentSwiperHeight',[[7],[3,'currpoiContentSwiperHeight']]]],[[8],'contentHeight',[[7],[3,'contentHeight']]]],[[8],'tip',[[6],[[6],[[6],[[7],[3,'goodsMsg']],[3,'floorList']],[1,0]],[3,'tips']]]])
Z(z[15])
Z([[7],[3,'isShowSticyBottomBtn']])
Z([[2,'!'],[[6],[[7],[3,'pageLoading']],[3,'show']]])
Z([[2,'?:'],[[7],[3,'navVisible']],[1,''],[1,'https://p0.meituan.net/travelcube/6ea63320e745d5b70f5e6d970c6a2c0b449.png']])
Z([3,'landing-nav'])
Z([a,z[7][1],[[2,'?:'],[[7],[3,'navVisible']],[1,''],[1,'background:transparent']]])
Z(z[8])
Z([[2,'?:'],[[7],[3,'navVisible']],[1,'美团外卖生鲜超市鲜花30分钟到家'],[1,'']])
Z([3,'middle'])
Z([3,'landing-content'])
Z([[2,'&&'],[[7],[3,'coupon']],[[6],[[7],[3,'coupon']],[3,'couponId']]])
Z([[7],[3,'Lxparams']])
Z([[7],[3,'coupon']])
Z([[7],[3,'from']])
Z([[7],[3,'newuserBubbleInfo']])
Z([1,1])
Z([[7],[3,'supriseCouponTime']])
Z([[7],[3,'noData']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'coupon']],[[6],[[7],[3,'coupon']],[3,'couponId']]],[1,'landing-empty'],[1,'']])
Z([[2,'&&'],[[7],[3,'activityUuid']],[[7],[3,'goodsMsgReady']]])
Z([[7],[3,'activityUuid']])
Z([3,'landingRecommondGoods'])
Z([3,'goToUsePacket'])
Z([3,'onNoData'])
Z([[7],[3,'btnVisible']])
Z([[7],[3,'goodsMsg']])
Z([3,'product'])
Z([[7],[3,'logData']])
Z([[7],[3,'messageid']])
Z([3,'landing-header'])
Z([1,true])
Z([[7],[3,'teamId']])
Z([3,'no-poi'])
Z(z[14])
Z([3,'onScrollCouponTab'])
Z([3,'coupon-tab-content-scroll'])
Z(z[47])
Z([[7],[3,'tabContentToCenterLeft']])
Z(z[47])
Z([3,'coupon-tab-content-inner'])
Z([[7],[3,'recomendPoi']])
Z([3,'onClickCouponTabItem'])
Z([3,'recommond-poi margin-left-0 tab-item tab-item-0'])
Z([3,'0'])
Z([3,'b_waimai_hrj3oo53_mv'])
Z([[6],[[6],[[7],[3,'poiMap']],[1,0]],[3,'lxTabData']])
Z([3,'coupon-tab-item-0'])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'list']])
Z([3,'coupon.couponViewId'])
Z(z[58])
Z([a,[3,'coupon-item-1 tab-item tab-item-'],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
Z(z[61])
Z([[6],[[6],[[7],[3,'poiMap']],[[2,'+'],[[7],[3,'index']],[1,1]]],[3,'lxTabData']])
Z([a,[3,'coupon-tab-item-'],z[70][2]])
Z([[9],[[9],[[8],'type',[1,2]],[[8],'coupon',[[7],[3,'coupon']]]],[[8],'isAct',[[2,'==='],[[7],[3,'currCouponTabIndex']],[[2,'+'],[[7],[3,'index']],[1,1]]]]])
Z([3,'coupon-inner'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[58])
Z([a,[3,'coupon-item-2 tab-item tab-item-'],z[70][2]])
Z(z[71])
Z(z[61])
Z(z[73])
Z([a,z[74][1],z[70][2]])
Z([[9],[[9],[[8],'type',[1,3]],[[8],'coupon',[[7],[3,'coupon']]]],[[8],'isAct',[[2,'==='],[[7],[3,'currCouponTabIndex']],[[2,'+'],[[7],[3,'index']],[1,1]]]]])
Z(z[76])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[58])
Z([a,[3,'coupon-item-01 tab-item tab-item-'],[[7],[3,'index']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'margin-left-0'],[1,'']]])
Z(z[96][2])
Z(z[61])
Z([[6],[[6],[[7],[3,'poiMap']],[[7],[3,'index']]],[3,'lxTabData']])
Z([a,z[74][1],z[96][2]])
Z([[9],[[9],[[8],'type',[1,1]],[[8],'coupon',[[7],[3,'coupon']]]],[[8],'isAct',[[2,'==='],[[7],[3,'currCouponTabIndex']],[[7],[3,'index']]]]])
Z(z[76])
Z(z[77])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[58])
Z([a,z[83][1],z[96][2],z[96][3],z[96][4]])
Z(z[96][2])
Z(z[61])
Z(z[99])
Z([a,z[74][1],z[96][2]])
Z([[9],[[9],[[8],'type',[1,3]],[[8],'coupon',[[7],[3,'coupon']]]],[[8],'isAct',[[2,'==='],[[7],[3,'currCouponTabIndex']],[[7],[3,'index']]]]])
Z(z[76])
Z([3,'module-loading'])
Z(z[15])
Z([1,false])
Z([3,'onPoiSwiperChange'])
Z([[7],[3,'currCouponTabIndex']])
Z([1,200])
Z(z[118])
Z([a,[3,'height: '],[[7],[3,'currpoiContentSwiperHeight']],[3,'rpx; min-height: '],[1,800],z[12][7]])
Z(z[65])
Z([3,'poiItem'])
Z([[7],[3,'poiMap']])
Z([3,'poiItem.id'])
Z([3,'overflow: visible;'])
Z([[6],[[7],[3,'poiItem']],[3,'isShowLoading']])
Z([[9],[[8],'isShowLoadingPoi',[[6],[[7],[3,'poiItem']],[3,'isShowLoading']]],[[8],'contentHeight',[[7],[3,'contentHeight']]]])
Z(z[116])
Z([[2,'!'],[[6],[[6],[[7],[3,'poiItem']],[3,'list']],[3,'length']]])
Z([[9],[[8],'contentHeight',[[7],[3,'contentHeight']]],[[8],'isMultCoupon',[[7],[3,'isMultCoupon']]]])
Z(z[49])
Z([a,[3,'poi-content-list poi-content-list-'],z[96][2]])
Z([3,'idx'])
Z([3,'listItem'])
Z([[6],[[7],[3,'poiItem']],[3,'list']])
Z([3,'listItem.id'])
Z([3,'b_waimai_zup84hv6_mv'])
Z([[6],[[7],[3,'listItem']],[3,'lxData']])
Z([a,[3,'coupon-poi-item-'],z[96][2],[3,'-'],[[7],[3,'idx']]])
Z([[9],[[9],[[8],'listItem',[[7],[3,'listItem']]],[[8],'tabIndex',[[7],[3,'index']]]],[[8],'poiIndex',[[7],[3,'idx']]]])
Z([3,'poi'])
Z([[2,'!'],[[6],[[6],[[7],[3,'poiMap']],[[7],[3,'currCouponTabIndex']]],[3,'hasMore']]])
Z([[6],[[7],[3,'poiItem']],[3,'isShowBottomLoading']])
Z([[8],'contentHeight',[1,100]])
Z(z[116])
Z(z[144])
Z([3,'poi-content-item'])
Z([3,'onClickPoiCouponItem'])
Z([3,'poi-coupon'])
Z([[7],[3,'poiIndex']])
Z([[7],[3,'tabIndex']])
Z([[6],[[7],[3,'listItem']],[3,'promotionInfo']])
Z([[2,'==='],[[6],[[7],[3,'listItem']],[3,'promotiontipDisp']],[1,'show']])
Z(z[65])
Z([3,'promotionItem'])
Z([[6],[[6],[[7],[3,'listItem']],[3,'promotionInfo']],[3,'promotionList']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([3,'poi-coupon-item'])
Z([3,'promotionItem.couponConfigId'])
Z([3,'poi-coupon-left'])
Z([[2,'==='],[[6],[[7],[3,'promotionItem']],[3,'is_red_packet']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'promotionItem']],[3,'is_red_packet']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'promotionItem']],[3,'is_red_packet']],[1,2]])
Z([3,'getCouponAndGoFoodPage'])
Z([3,'poi-msg-content'])
Z(z[155])
Z([[6],[[7],[3,'listItem']],[3,'id']])
Z([[6],[[7],[3,'listItem']],[3,'poi_id_str']])
Z(z[153])
Z(z[154])
Z([3,'poi-msg'])
Z([3,'poi-msg-row-1'])
Z([3,'poi-delevery'])
Z([[6],[[7],[3,'listItem']],[3,'distance']])
Z([[2,'&&'],[[6],[[7],[3,'listItem']],[3,'distance']],[[6],[[7],[3,'listItem']],[3,'delivery_time_tip']]])
Z([[6],[[7],[3,'listItem']],[3,'delivery_time_tip']])
Z([[6],[[7],[3,'listItem']],[3,'button']])
Z([3,'poi-sale-msg'])
Z([[6],[[7],[3,'listItem']],[3,'wm_poi_score']])
Z([[6],[[7],[3,'listItem']],[3,'month_saled_content']])
Z([[6],[[7],[3,'listItem']],[3,'recommondReason']])
Z([[6],[[6],[[7],[3,'listItem']],[3,'recommondReason']],[3,'icon_url']])
Z([[2,'&&'],[[6],[[7],[3,'listItem']],[3,'label_info']],[[6],[[6],[[7],[3,'listItem']],[3,'label_info']],[3,'length']]])
Z([3,'onDiscountClick'])
Z(z[153])
Z(z[154])
Z([[6],[[7],[3,'listItem']],[3,'label_info']])
Z([3,'500'])
Z([3,'productIndex'])
Z([3,'productItem'])
Z([[6],[[7],[3,'listItem']],[3,'productList']])
Z([3,'productItem.sku_id'])
Z(z[167])
Z([3,'poi-product-item'])
Z(z[155])
Z(z[170])
Z(z[171])
Z(z[153])
Z([[7],[3,'productIndex']])
Z([[6],[[7],[3,'productItem']],[3,'spu_id']])
Z(z[154])
Z(z[43])
Z([3,'b_waimai_uimqrakh_mv'])
Z([[6],[[7],[3,'productItem']],[3,'lxData']])
Z([a,[3,'coupon-poi-product-item-'],z[154],z[142][3],z[153],z[142][3],z[202]])
Z([[6],[[7],[3,'productItem']],[3,'unify_price']])
Z([3,'NEW_LANDING_POI_LIST_PRODUCT'])
Z([3,'5'])
Z([3,'24'])
Z(z[209])
Z([3,'product-price'])
Z([[2,'~'],[[2,'~'],[[12],[[6],[[7],[3,'wxsModule']],[3,'getFloat']],[[5],[[6],[[7],[3,'productItem']],[3,'price']]]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'productItem']],[3,'origin_price']],[[2,'!=='],[[6],[[7],[3,'productItem']],[3,'origin_price']],[[6],[[7],[3,'productItem']],[3,'price']]]],[[12],[[6],[[7],[3,'wxsModule']],[3,'isShowOrigin']],[[5],[[5],[[6],[[7],[3,'productItem']],[3,'price']]],[[6],[[7],[3,'productItem']],[3,'origin_price']]]]])
Z(z[76])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'coupon-inner coupon-inner-1'])
Z([[6],[[7],[3,'coupon']],[3,'couponLimit']])
Z([[9],[[9],[[8],'isAct',[[7],[3,'isAct']]],[[8],'threeDay',[[6],[[7],[3,'coupon']],[3,'threeDay']]]],[[8],'showTime',[[6],[[7],[3,'coupon']],[3,'showTime']]]])
Z([3,'coupon-time'])
Z([[2,'==='],[[7],[3,'type']],[1,2]])
Z([3,'coupon-inner coupon-inner-2'])
Z(z[220])
Z(z[221])
Z(z[222])
Z([[2,'==='],[[7],[3,'type']],[1,3]])
Z([3,'coupon-inner coupon-inner-3'])
Z(z[220])
Z(z[221])
Z(z[222])
Z(z[222])
Z(z[222])
Z([[2,'!'],[[7],[3,'threeDay']]])
Z([[2,'&&'],[[7],[3,'showTime']],[[6],[[7],[3,'showTime']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'dacuPop']],[[6],[[6],[[7],[3,'dacuPop']],[3,'couponList']],[3,'length']]],[[7],[3,'isShowSupirseCouponDialog']]])
Z(z[28])
Z([3,'3000'])
Z([3,'onCloseSupirseClick'])
Z(z[30])
Z([[7],[3,'dacuPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./sub-activity-inner/new-landing/index.wxml','../../components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["no-poi"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':no-poi'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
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
d_[x[0]]["coupon-tab"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':coupon-tab'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['bindscroll',51,'class',1,'enhanced',2,'scrollLeft',3,'scrollX',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',56,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,57,e,s,gg)){oD.wxVkey=1
var hG=_mz(z,'view',['bind:tap',58,'class',1,'data-index',2],[],e,s,gg)
var oH=_mz(z,'lx-expose',['bid',61,'lab',1,'uniqueKey',2],[],e,s,gg)
_(hG,oH)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,64,e,s,gg)){fE.wxVkey=1
var cI=_v()
_(fE,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['bind:tap',69,'class',1,'data-index',2],[],aL,lK,gg)
var oP=_mz(z,'lx-expose',['bid',72,'lab',1,'uniqueKey',2],[],aL,lK,gg)
var xQ=_v()
_(oP,xQ)
var oR=_oz(z,76,aL,lK,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,75,aL,lK,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],1,5738)
_(bO,oP)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,67,oJ,e,s,gg,cI,'coupon','index','coupon.couponViewId')
}
var cF=_v()
_(oD,cF)
if(_oz(z,77,e,s,gg)){cF.wxVkey=1
var hU=_v()
_(cF,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'view',['bind:tap',82,'class',1,'data-index',2],[],oX,cW,gg)
var e2=_mz(z,'lx-expose',['bid',85,'lab',1,'uniqueKey',2],[],oX,cW,gg)
var b3=_v()
_(e2,b3)
var o4=_oz(z,89,oX,cW,gg)
var x5=_gd(x[0],o4,e_,d_)
if(x5){
var o6=_1z(z,88,oX,cW,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[0],1,6643)
_(t1,e2)
_(lY,t1)
return lY
}
hU.wxXCkey=4
_2z(z,80,oV,e,s,gg,hU,'coupon','index','coupon.couponViewId')
}
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
}
else{oD.wxVkey=2
var f7=_v()
_(oD,f7)
if(_oz(z,90,e,s,gg)){f7.wxVkey=1
var h9=_v()
_(f7,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'view',['bind:tap',95,'class',1,'data-index',2],[],oBB,cAB,gg)
var eFB=_mz(z,'lx-expose',['bid',98,'lab',1,'uniqueKey',2],[],oBB,cAB,gg)
var bGB=_v()
_(eFB,bGB)
var oHB=_oz(z,102,oBB,cAB,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB=_1z(z,101,oBB,cAB,gg) || {}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],1,7625)
_(tEB,eFB)
_(lCB,tEB)
return lCB
}
h9.wxXCkey=4
_2z(z,93,o0,e,s,gg,h9,'coupon','index','coupon.couponViewId')
}
var c8=_v()
_(oD,c8)
if(_oz(z,103,e,s,gg)){c8.wxVkey=1
var fKB=_v()
_(c8,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'view',['bind:tap',108,'class',1,'data-index',2],[],oNB,hMB,gg)
var aRB=_mz(z,'lx-expose',['bid',111,'lab',1,'uniqueKey',2],[],oNB,hMB,gg)
var tSB=_v()
_(aRB,tSB)
var eTB=_oz(z,115,oNB,hMB,gg)
var bUB=_gd(x[0],eTB,e_,d_)
if(bUB){
var oVB=_1z(z,114,oNB,hMB,gg) || {}
var cur_globalf=gg.f
tSB.wxXCkey=3
bUB(oVB,oVB,tSB,gg)
gg.f=cur_globalf
}
else _w(eTB,x[0],1,8543)
_(lQB,aRB)
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=4
_2z(z,106,cLB,e,s,gg,fKB,'coupon','index','coupon.couponViewId')
}
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
}
oD.wxXCkey=1
oD.wxXCkey=3
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["module-loading"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':module-loading'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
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
d_[x[0]]["poi-content"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':poi-content'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',118,'bindchange',1,'current',2,'duration',3,'indicatorDots',4,'style',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('swiper-item')
_rz(z,cI,'style',128,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,129,cF,fE,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
var aL=_oz(z,131,cF,fE,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,130,cF,fE,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],1,9475)
}
else if(_oz(z,132,cF,fE,gg)){oJ.wxVkey=2
var bO=_v()
_(oJ,bO)
var oP=_oz(z,134,cF,fE,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,133,cF,fE,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,9701)
}
else{oJ.wxVkey=3
var fS=_n('view')
_rz(z,fS,'class',135,cF,fE,gg)
var oV=_v()
_(fS,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'lx-expose',['bid',140,'lab',1,'uniqueKey',2],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
var o4=_oz(z,144,lY,oX,gg)
var x5=_gd(x[0],o4,e_,d_)
if(x5){
var o6=_1z(z,143,lY,oX,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[0],1,10101)
_(aZ,e2)
return aZ
}
oV.wxXCkey=4
_2z(z,138,cW,cF,fE,gg,oV,'listItem','idx','listItem.id')
var cT=_v()
_(fS,cT)
if(_oz(z,145,cF,fE,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,146,cF,fE,gg)){hU.wxVkey=1
var f7=_v()
_(hU,f7)
var c8=_oz(z,148,cF,fE,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,147,cF,fE,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],1,10412)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oJ,fS)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,126,oD,e,s,gg,xC,'poiItem','index','poiItem.id')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["poi"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':poi'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',150,e,s,gg)
var xC=_mz(z,'view',['bindtap',151,'class',1,'data-poiIndex',2,'data-tabIndex',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,155,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,156,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,160,cI,oH,gg)){aL.wxVkey=1
}
var tM=_n('view')
_rz(z,tM,'class',161,cI,oH,gg)
var eN=_n('view')
_rz(z,eN,'class',163,cI,oH,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,164,cI,oH,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,165,cI,oH,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,166,cI,oH,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,eN)
_(oJ,tM)
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,159,hG,e,s,gg,cF,'promotionItem','index','')
}
fE.wxXCkey=1
}
oD.wxXCkey=1
_(oB,xC)
var oR=_mz(z,'view',['catch:tap',167,'class',1,'data-coupon',2,'data-poiid',3,'data-poiidstr',4,'data-poiindex',5,'data-tabindex',6],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',174,e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',175,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',176,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,177,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,178,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(cW,aZ)
if(_oz(z,179,e,s,gg)){aZ.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,180,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(fS,hU)
var t1=_n('view')
_rz(z,t1,'class',181,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,182,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,183,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,184,e,s,gg)){o4.wxVkey=1
var x5=_v()
_(o4,x5)
if(_oz(z,185,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(fS,t1)
var cT=_v()
_(fS,cT)
if(_oz(z,186,e,s,gg)){cT.wxVkey=1
var o6=_mz(z,'discount-info',['bind:onDiscountClick',187,'data-poiindex',1,'data-tabindex',2,'discountList',3,'maxShowLen',4],[],e,s,gg)
_(cT,o6)
}
cT.wxXCkey=1
cT.wxXCkey=3
_(oR,fS)
var f7=_v()
_(oR,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'view',['catch:tap',196,'class',1,'data-coupon',2,'data-poiid',3,'data-poiidstr',4,'data-poiindex',5,'data-productindex',6,'data-spuid',7,'data-tabindex',8,'data-type',9],[],o0,h9,gg)
var aDB=_mz(z,'lx-expose',['bid',206,'lab',1,'uniqueKey',2],[],o0,h9,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,209,o0,h9,gg)){tEB.wxVkey=1
var eFB=_mz(z,'unify-price',['identify',210,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],o0,h9,gg)
_(tEB,eFB)
}
else{tEB.wxVkey=2
var bGB=_n('view')
_rz(z,bGB,'class',214,o0,h9,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,215,o0,h9,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,216,o0,h9,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(tEB,bGB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
_(lCB,aDB)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,194,c8,e,s,gg,f7,'productItem','productIndex','productItem.sku_id')
_(oB,oR)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-inner"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':coupon-inner'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,218,e,s,gg)){oB.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',219,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,220,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
var oH=_oz(z,222,e,s,gg)
var cI=_gd(x[0],oH,e_,d_)
if(cI){
var oJ=_1z(z,221,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[0],1,17219)
cF.wxXCkey=1
_(oB,fE)
}
var xC=_v()
_(r,xC)
if(_oz(z,223,e,s,gg)){xC.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',224,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,225,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
var eN=_oz(z,227,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,226,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],1,17909)
aL.wxXCkey=1
_(xC,lK)
}
var oD=_v()
_(r,oD)
if(_oz(z,228,e,s,gg)){oD.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',229,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,230,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
var cT=_oz(z,232,e,s,gg)
var hU=_gd(x[0],cT,e_,d_)
if(hU){
var oV=_1z(z,231,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[0],1,18599)
oR.wxXCkey=1
_(oD,xQ)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-time"]=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var b=x[0]+':coupon-time'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',234,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,235,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,236,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var cRC=e_[x[0]].i
var hSC=e_[x[0]].j
_ai(cRC,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var oVC=_v()
_(r,oVC)
var lWC=_oz(z,1,e,s,gg)
var aXC=_gd(x[0],lWC,e_,d_)
if(aXC){
var tYC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oVC.wxXCkey=3
aXC(tYC,tYC,oVC,gg)
gg.f=cur_globalf
}
else _w(lWC,x[0],1,159)
var oTC=_v()
_(r,oTC)
if(_oz(z,2,e,s,gg)){oTC.wxVkey=1
var eZC=_n('view')
_rz(z,eZC,'class',3,e,s,gg)
var b1C=_mz(z,'nav-bar',['backIcon',4,'bind:onNavbarHeightConfirm',1,'middleIconStyle',2,'navStyle',3,'showBack',4,'title',5,'titleStyle',6],[],e,s,gg)
_(eZC,b1C)
var o2C=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
var o4C=_oz(z,14,e,s,gg)
var f5C=_gd(x[0],o4C,e_,d_)
if(f5C){
var c6C=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
x3C.wxXCkey=3
f5C(c6C,c6C,x3C,gg)
gg.f=cur_globalf
}
else _w(o4C,x[0],1,1268)
var h7C=_n('view')
_rz(z,h7C,'class',15,e,s,gg)
var c9C=_v()
_(h7C,c9C)
var o0C=_oz(z,17,e,s,gg)
var lAD=_gd(x[0],o0C,e_,d_)
if(lAD){
var aBD=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
c9C.wxXCkey=3
lAD(aBD,aBD,c9C,gg)
gg.f=cur_globalf
}
else _w(o0C,x[0],1,1554)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,18,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(o2C,h7C)
_(eZC,o2C)
_(oTC,eZC)
}
else{oTC.wxVkey=2
var tCD=_v()
_(oTC,tCD)
if(_oz(z,19,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'nav-bar',['backIcon',20,'class',1,'navStyle',2,'showBack',3,'title',4,'titlePlace',5],[],e,s,gg)
_(tCD,eDD)
var bED=_n('view')
_rz(z,bED,'class',26,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,27,e,s,gg)){oFD.wxVkey=1
var fID=_mz(z,'coupon-tip',['Lxparams',28,'coupon',1,'from',2,'newuserBubbleInfo',3,'status',4,'supriseCouponTime',5],[],e,s,gg)
_(oFD,fID)
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,34,e,s,gg)){xGD.wxVkey=1
var cJD=_n('empty')
_rz(z,cJD,'myClass',35,e,s,gg)
_(xGD,cJD)
}
var oHD=_v()
_(bED,oHD)
if(_oz(z,36,e,s,gg)){oHD.wxVkey=1
var hKD=_mz(z,'product-recommend',['activityUuid',37,'apiUrl',1,'bind:goToUsePacket',2,'bind:noData',3,'btnVisible',4,'goodsMsg',5,'id',6,'logData',7,'messageid',8,'myHeader',9,'showHeaderTip',10,'teamId',11],[],e,s,gg)
_(oHD,hKD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
xGD.wxXCkey=1
xGD.wxXCkey=3
oHD.wxXCkey=1
oHD.wxXCkey=3
_(tCD,bED)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
}
var cUC=_v()
_(r,cUC)
if(_oz(z,237,e,s,gg)){cUC.wxVkey=1
var oLD=_mz(z,'suprise',['Lxparams',238,'autoCloseTime',1,'bind:onCloseSupirseClick',2,'from',3,'supriseCoupon',4],[],e,s,gg)
_(cUC,oLD)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
cRC.pop()
hSC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-landing/index.wxml'] = [$gwx5_XC_7, './sub-activity-inner/new-landing/index.wxml'];else __wxAppCode__['sub-activity-inner/new-landing/index.wxml'] = $gwx5_XC_7( './sub-activity-inner/new-landing/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-landing/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-landing/index.js";define("sub-activity-inner/new-landing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../@babel/runtime/helpers/toConsumableArray"),o=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../adapter/index.js"),s=require("../../utils/param.js"),c=t(require("../../utils/throttle.js")),u=t(require("./log-data.js")),p=t(require("../../utils/coupon-countdown.js")),d=t(require("../../utils/rpxTranslate.js")),l=require("../../utils/timeTool.js"),h=t(require("./log.js")),g=t(require("../../utils/business/errorInfoReport.js")),f=require("../../utils/get-poi-id.js"),m=require("../../api/analytics.js").manual_pv,b=require("../../api/index.js"),C=b.landingCoupon,v=b.newuserBubble,x=b.landingRecommondGoods,w=b.getThisCoupon,S=require("../../pages/base.js"),T=require("../log.js"),y=require("../../utils/mix.js"),D=wx.getSystemInfoSync().windowHeight,_=r.wxAPI.switchTab,L=r.wxAPI.redirectTo,I=r.wxAPI.navigateTo,M=new p.default,P=S({data:{pageLoading:{show:!0},btnVisible:!1,coupon:{},activityUuid:"",messageid:"",teamId:"",navVisible:!1,noData:!1,logData:u.default,supriseCouponTime:null,newuserBubbleInfo:null,isShowSupirseCouponDialog:!0,noPoi:!1,selsectedCoupon:-1,poiMap:[]},couponTabScrollLeft:0,route_options:{},startSupriseTimeCount:function(t){var e=this;M.startCountDown(t,(function(t){e.setData({supriseCouponTime:t})}))},getNewuserBubble:function(){var t=this;return i(n().mark((function e(){var o,a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o=t.route_options.teamId,console.log("this.route_options",{teamId:o}),e.next=5,v({teamId:o},"GET");case 5:a=e.sent,t.setData({newuserBubbleInfo:a}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),console.log("getNewuserBubble error",e.t0);case 12:case"end":return e.stop()}}),e,null,[[0,9]])})))()},onCloseSupirseClick:function(){this.setData({isShowSupirseCouponDialog:!1})},onNavbarHeightConfirm:function(t){var e=this,o=wx.getSystemInfoSync(),a=o.statusBarHeight,n=o.system.indexOf("iOS")>-1?44:48,i=t?t.detail.height:n+a;this.setData({contentHeight:(0,d.default)(Number(D),"rpx")-402,contentTopDistance:402-(0,d.default)(Number(i),"rpx"),navBarHeight:(0,d.default)(Number(i),"rpx")},(function(){e.getCouponTabTop()}))},isInViewPortCenter:function(t,e){var o=(0,d.default)(e.left,"rpx")-(750-(0,d.default)(e.width,"rpx"))/2,a=o+this.couponTabScrollLeft;return{toCenterNeedDistance:o,tabContentToCenterLeft:-(a=Math.max(a,0))}},onScrollCouponTab:function(t){var e=t.detail.scrollLeft;this.couponTabScrollLeft=(0,d.default)(e,"rpx")},getTabPos:function(t){var e=this,o=this.createSelectorQuery();o.select(".coupon-tab-content-inner").boundingClientRect(),o.select(".tab-item-".concat(t)).boundingClientRect(),o.exec((function(t){var o=t[0],a=t[1];if(o&&a){var n=e.isInViewPortCenter(o,a).tabContentToCenterLeft;e.setData({tabContentToCenterLeft:Math.abs(n/2)})}}))},resetTabData:function(){this.setData(a(a(a(a(a({},"poiMap[".concat(this.data.currCouponTabIndex,"].list"),[]),"poiMap[".concat(this.data.currCouponTabIndex,"].pageNum"),1),"poiMap[".concat(this.data.currCouponTabIndex,"].hasMore"),!0),"poiMap[".concat(this.data.currCouponTabIndex,"].cacheNotice"),""),"poiMap[".concat(this.data.currCouponTabIndex,"].isShowLoading"),!0))},setTabPos:function(t){this.firstEnterByAnchored||this.resetTabData(),this.firstEnterByAnchored=!1,this.setData({currCouponTabIndex:Number(t)}),this.getTabPos(t)},onPoiSwiperChange:function(t){var e=t.detail,o=e.current,a=e.source;console.log("========current=",o,this.data.currCouponTabIndex),"touch"===a&&this.setTabPos(o),this.setPoiContentShowStatus(o)},setPoiContentShowStatus:function(t){var e=this.data.poiMap[t].list;e&&e.length?this.getCurrPoiContentHeight(t):(this.setData(a({},"poiMap[".concat(t,"].isShowLoading"),!0)),wx.pageScrollTo({scrollTop:(402-this.data.navBarHeight-16)/2,duration:0}),this.getPoiByCoupon(t,"switch-tab"))},setPoiLxData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e.forEach((function(e,n){var i=e.promotionInfo,r=e.id,s=e.poi_id_str,c=e.productList,u=o(o({cancel_from:t.route_options.from,is_more_details:i?0:1,message_id:t.route_options.messageid,poi_id:f(r,s),poi_index:n},a),t.Lxparams);e.lxData=u,c.forEach((function(t,e){t.lxData=Object.assign({index:e,spu_id:t.spu_id,sku_id:t.sku_id},u)}))}))},getCurrScene:function(){return{1:"orderLuckyCoupon",2:"inviteOverbook",3:"teamLike"}[this.route_options.from]},getPoiByCoupon:function(t,o){var r=this;return i(n().mark((function i(){var s,c,u,p,d,l,h,f,m,b,C,v,w,S,T,y,D;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(n.prev=0,s=r.data,c=s.poiMap,u=s.currCouponTabIndex,t||0===t||(t=Number(u)),p=r.route_options.teamId,d=c[t],l=d.hasMore,h=d.pageNum,f=d.cacheNotice,m=d.coupon,b=void 0===m?"":m,C=d.isLoading,l&&!C){n.next=7;break}return n.abrupt("return");case 7:return r.setData(a({},"poiMap[".concat(t,"].isLoading"),!0)),v=null,"switch-tab"===o&&(v=h),"load-more"===o&&(r.showCurrTabBottomLoading(!0),v=1+Number(h)),w={"page.currentPage":v,"page.hasMore":l,teamId:p,sort:!1,cache_notice:f,"coupon.channelUrlKey":b.urlKey,"coupon.couponConfigId":b.couponConfigId,"coupon.couponViewId":b.couponViewId,scene:r.getCurrScene(),rule_id:r.Lxparams.rule_id},n.next=14,x(w);case 14:S=n.sent,g.default.raptorSetMetric("SGLandingRecommondGoodsApiSuccess",1,{activityUuid:r.data.activityUuid,function:"getPoiByCoupon"}),T=c[t].list,(y=(S.floorList||[])[0])?(D=y.poiList||[],T.push.apply(T,e(D)),r.setPoiLxData(T,{stid:y.stid,strategyId:y.trace_Id}),"load-more"===o&&r.setData(a(a(a({},"poiMap[".concat(t,"].list"),T),"poiMap[".concat(t,"].pageNum"),v),"poiMap[".concat(t,"].hasMore"),y.page.hasMore),(function(){r.getCurrPoiContentHeight(t),c&&g.default.raptorSetMetric("SGLandingRecommondGoodsRenderedSuccess",1,{activityUuid:r.data.activityUuid,function:"getPoiByCoupon"})})),"switch-tab"===o&&r.setData(a(a(a(a({currpoiContentSwiperHeight:Math.max(448*T.length,r.data.contentHeight)},"poiMap[".concat(t,"].list"),T),"poiMap[".concat(t,"].isShowLoading"),!(T&&T.length)),"poiMap[".concat(t,"].hasMore"),y.page.hasMore),"poiMap[".concat(t,"].cacheNotice"),S.cache_notice),(function(){r.getCurrPoiContentHeight(t),c&&g.default.raptorSetMetric("SGLandingRecommondGoodsRenderedSuccess",1,{activityUuid:r.data.activityUuid,function:"getPoiByCoupon"})}))):r.setData(a(a({},"poiMap[".concat(t,"].hasMore"),!0),"poiMap[".concat(t,"].isShowLoading"),!1),(function(){g.default.raptorSetMetric("SGLandingRecommondGoodsRenderedSuccess",1,{activityUuid:r.data.activityUuid,function:"getPoiByCoupon"})})),n.next=24;break;case 21:n.prev=21,n.t0=n.catch(0),r.setData(a({},"poiMap[".concat(t,"].isShowLoading"),!1));case 24:return n.prev=24,r.setData(a({},"poiMap[".concat(t,"].isLoading"),!1)),r.showCurrTabBottomLoading(!1),n.finish(24);case 28:case"end":return n.stop()}}),i,null,[[0,21,24,28]])})))()},onClickPoiCouponItem:function(t){var e=t.currentTarget.dataset,o=e.poiindex,n=e.tabindex,i="show";i="up"===this.data.poiMap[n].list[o].promotiontipDisp?"show":"up",this.setData(a({},"poiMap[".concat(n,"].list[").concat(o,"].promotiontipDisp"),i)),this._lxClickCouponExpose(n,o)},onDiscountClick:function(t){var e=t.currentTarget.dataset,o=e.poiindex,a=e.tabindex;this._lxClickDynamicTag(a,o),this.getCurrPoiContentHeight(this.data.currCouponTabIndex)},showCurrTabBottomLoading:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=this.data,o=e.currCouponTabIndex,n=e.poiMap;this.setData(a({},"poiMap[".concat(o,"].isShowBottomLoading"),n[o].hasMore&&t))},getCurrPoiContentHeight:function(t){var e=this;setTimeout((function(){var o=e.createSelectorQuery();o.select(".poi-content-list-".concat(t)).boundingClientRect(),o.exec((function(t){var o=t[0];o&&e.setData({currpoiContentSwiperHeight:(0,d.default)(o.height,"rpx")+150})}))}))},handleDacuData:function(t){if(!t||!t.couponArea)return{};var e=t.couponArea,a=e.couponList,n=e.recommondPoi,i=(t.floorList||[])[0]||{},r=[],s=1,c=!1,u=o({cancel_from:this.route_options.from,stid:i.stid,strategyId:i.trace_Id},this.Lxparams);this.setPoiLxData(i.poiList,{stid:i.stid,strategyId:i.trace_Id});var p=t.cache_notice;i.page?(s=i.page.currentPage,c=i.page.hasMore):(s=1,c=!0);var d=this.getAnchoredIndex(this.initAnchoredCoupon,t);return console.log("======adadasdad",d),n&&n.title&&r.push({key:"recommondPoi",pageSize:10,pageNum:1,hasMore:!0,list:[],cacheNotice:"",lxTabData:Object.assign({coupon_id:-999,list_goods_position:1},u)}),a&&a.length&&a.map((function(t,e){var o=t.couponViewId,a=t.couponConfigId,i=t.urlKey;r.push({key:o,pageSize:10,pageNum:1,hasMore:!0,list:[],cacheNotice:"",coupon:{couponConfigId:a,urlKey:i,couponViewId:o},isShowLoading:!0,lxTabData:Object.assign({coupon_id:a||-999,list_goods_position:n?e+2:e+1},u)})})),r[d]=Object.assign(r[d],{pageNum:s,hasMore:c,list:i.poiList,cacheNotice:p,isShowLoading:!1}),this.setData({currpoiContentSwiperHeight:Math.max(448*(i.poiList||[]).length,this.data.contentHeight)}),{poiMap:r}},goHomePage:function(){_({url:"/pages/index/index"})},onClickGoUseCoupon:function(t){var e=t.currentTarget.dataset,o=e.tabindex,a=e.poiindex;this.handleGetCouponAndGoFoodPage(e),this._lxClickGoUseCoupon(o,a)},getCouponAndGoFoodPage:function(t){var e=t.currentTarget.dataset,o=e.tabindex,a=e.poiindex,n=e.productindex,i=e.type;this.handleGetCouponAndGoFoodPage(e),"product"===i?this._lxClickPoiProduct(o,a,n):this._lxClickPoi(o,a)},handleGetCouponAndGoFoodPage:function(t){var e=this;return i(n().mark((function o(){var a,i,r,s,c,u,p,d,l,h,f,m,b,C,v,x,S,T,y;return n().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(a=t.tabindex,i=t.poiid,r=t.poiidstr,s=t.coupon,c=t.poiindex,u=t.productindex,p=t.type,g.default.raptorSetMetric("SGClickGetCouponAndGoFoodPageBtn",1,{activityUuid:e.data.activityUuid}),d=e.data.poiMap[a].list[c],l=d.scheme,h=d.productList,f="product"===p?h[u].scheme:l,o.prev=4,!(s&&s.promotionList&&s.promotionList.length)){o.next=15;break}if(m=s.promotionList,!(b=m.find((function(t){return 0===t.status&&1===t.is_red_packet})))){o.next=15;break}return C=b.couponConfigId,v=b.urlKey,x=b.activityId,o.next=12,w({wm_poi_id:i,poi_id_str:r,coupon_id:C,activity_id:x,channel_url_key:v,scene_code:"friendAssistance_wxapp",sub_scene_code:"friendAssistance_wxapp_1"});case 12:S=o.sent,T=S.toast,f="".concat(f,"&pageToast=").concat(T||"");case 15:o.next=21;break;case 17:o.prev=17,o.t0=o.catch(4),y=o.t0&&o.t0.msg,f="".concat(f,"&pageToast=").concat(y||"优惠券走丢了");case 21:return o.prev=21,I({url:"".concat(f,"&from=newlandingpage")}),g.default.raptorSetMetric("SGNavigateToFoodPageSuccess",1,{activityUuid:e.data.activityUuid}),o.finish(21);case 25:case"end":return o.stop()}}),o,null,[[4,17,21,25]])})))()},handleCouponTimeShow:function(t){var e=this;t.forEach((function(t,o){var n=t.threeDay,i=t.etime;if(n){if(!i||Number(i)<0)return;t.countTime=i;var r=(0,l.formatSeconds)({showCountDown:!0,seconds:i,HH_high_limit:72}),s=r.HH,c=r.MM,u=r.SS;e.setData(a({},"goodsMsg.couponArea.couponList[".concat(o,"].showTime"),[s,c,u])),l.interval.clearInterval(e.countDownInterval),t.countDownInterval=l.interval.setInterval((function(){t.countTime-=1,0===t.countTime&&l.interval.clearInterval(t.countDownInterval);var n=(0,l.formatSeconds)({seconds:t.countTime,HH_high_limit:72});0===n.DD&&e.delaySetData(a({},"goodsMsg.couponArea.couponList[".concat(o,"].showTime"),[n.HH,n.MM,n.SS]))}),1e3)}else e.setData(a({},"goodsMsg.couponArea.couponList[".concat(o,"].showTime"),"有效期至".concat(i)))}))},delaySetData:function(t){var e=this;this.setDataTimer?this.tempData=Object.assign(this.tempData||{},t):this.setDataTimer=setTimeout((function(){e.setData(Object.assign(e.tempData||{},t)),e.tempData=null,e.setDataTimer=null}),1e3)},getCouponTabTop:function(){var t=this,e=this.createSelectorQuery();e.select(".coupon-tab-content").boundingClientRect(),e.exec((function(e){var o=e[0];if(o){var a=o.top;t.tabContentTop=(0,d.default)(a,"rpx"),console.log("======aaa",a),t.setData({tabContentTop:t.tabContentTop})}}))},getGoodsMsg:function(){var t=arguments,e=this;return i(n().mark((function a(){var i,r,s,c,u,p,d,l,h,f;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.length>0&&void 0!==t[0]?t[0]:"",a.prev=1,r=e.route_options,s=r.teamId,c=r.coupon,u=r.couponShowList,p=null,c&&(p=JSON.parse(decodeURIComponent(c)),e.initAnchoredCoupon=p),d={needCouponTab:!0,"page.currentPage":1,"page.hasMore":!0,teamId:s,sort:!0,scene:e.getCurrScene(),"coupon.channelUrlKey":p?p.urlKey:"","coupon.couponConfigId":p?p.couponConfigId:"","coupon.couponViewId":p?p.couponViewId:"",rule_id:e.Lxparams.rule_id,couponShowList:u?decodeURIComponent(u):""},a.next=8,x(d);case 8:l=a.sent,g.default.raptorSetMetric("SGLandingRecommondGoodsApiSuccess",1,{activityUuid:i,function:"getGoodsMsg"}),e.Lxparams=o(o({},e.Lxparams),{},{abtest:l.abtest||-999}),"dacu"===l.newUserPageStyle?(e.newUserPageStyle="dacu",h=l.couponArea.couponList,f=e.getAnchoredIndex(p,l),e.setData(o(o({},e.handleDacuData(l)),{},{currCouponTabIndex:Number(f),goodsMsg:l,goodsMsgReady:!0,Lxparams:e.Lxparams}),(function(){e.getCurrPoiContentHeight(f),e.getCouponTabTop(),e.initAnchoredCoupon&&(e.firstEnterByAnchored=!0,e.switchCouponTabItem(f)),e.setData({pageLoading:{show:!1}}),g.default.raptorSetMetric("SGLandingRecommondGoodsRenderedSuccess",1,{activityUuid:i,function:"getGoodsMsg"})})),e.handleCouponTimeShow(h||[])):e.setData({goodsMsg:l,goodsMsgReady:!0,Lxparams:e.Lxparams},(function(){g.default.raptorSetMetric("SGLandingRecommondGoodsRenderedSuccess",1,{activityUuid:i,function:"getGoodsMsg"})})),a.next=17;break;case 14:a.prev=14,a.t0=a.catch(1),"dacu"===e.newUserPageStyle?e.setData({pageLoading:{show:!1}}):e.onNoData();case 17:case"end":return a.stop()}}),a,null,[[1,14]])})))()},getAnchoredIndex:function(t,e){var o=0;if(!t)return o;var a=e.couponArea,n=a.recommondPoi,i=a.couponList;return n&&n.title&&(o+=1),i.find((function(e,a){var n=e.couponConfigId,i=e.urlKey;return o+=a,i===t.urlKey&&n===t.couponConfigId})),o},handleDacuPop:function(t){var e=t.pop;e&&this.setData({dacuPop:e})},onClickCouponTabItem:function(t){var e=t.currentTarget.dataset.index;this.isCurrTab(e)||(this.setTabPos(e),this._lxClickTab(e))},isCurrTab:function(t){return Number(t)===Number(this.data.currCouponTabIndex)},switchCouponTabItem:function(t){this.setTabPos(t)},onLoad:function(t){var e=this;return i(n().mark((function a(){var i,s,c,u,p,d,l;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.teamId,s=t.activityUuid,c=t.messageid,u=void 0===c?"":c,p=t.scene,d=t.from,e.route_options=t,e.Lxparams={channel_id:t.channel_id||-999,rule_id:t.rule_id||-999},e.loading(!1),e.onNavbarHeightConfirm(),a.next=7,e.getGoodsMsg(s);case 7:if(a.prev=7,l=null,3===Number(d)){a.next=15;break}return e.getNewuserBubble(),a.next=13,C({teamId:i,scene:p});case 13:l=a.sent,"dacu"===e.newUserPageStyle?e.handleDacuPop(l):(l&&l.etime&&l.etime>0&&e.startSupriseTimeCount(l.etime),l&&e.setData({coupon:l}));case 15:e.setData({from:d,activityUuid:s,messageid:u,teamId:i,pageLoading:{show:!1}}),a.next=27;break;case 18:if(a.prev=18,a.t0=a.catch(7),5!==a.t0.code){a.next=24;break}return(0,r.Login)({afterLoginAction:"activity-page-refresh"}),a.abrupt("return");case 24:e.setData({pageLoading:{show:!1}}),e.onNoData(),e.toast({message:"请求异常，请稍后重试"});case 27:m({c_id:"c_waimai_f8oya9vb",val_lab:{custom:o({},e.Lxparams)}});case 28:case"end":return a.stop()}}),a,null,[[7,18]])})))()},onShow:function(){"activity-page-refresh"===getApp().afterLoginAction&&(getApp().afterLoginAction="",L({url:"/sub-activity/new-landing/index?".concat((0,s.setQueryString)(this.route_options||{}))}))},diffRepeatData:function(t){var e=this,o={};return Object.keys(t).forEach((function(a){e.data[a]!==t[a]&&(o[a]=t[a])})),o},onPageScroll:(0,c.default)((function(t){var e=t.scrollTop,o=e>=(this.tabContentTop-this.data.navBarHeight)/2,a=this.diffRepeatData({navVisible:o,btnVisible:e>=D,isCouponTabSticky:o,isShowSticyBottomBtn:e>D});Object.keys(a).length&&(console.log("======>>>>>>>",a),this.setData(a))}),10),onReachBottom:function(){var t=this.data.goodsMsg;if(t&&"dacu"===t.newUserPageStyle)this.getPoiByCoupon(null,"load-more");else{var e=this.selectComponent("#product");e&&e.loadMorePoi()}},onNoData:function(){this.setData({noData:!0})},goToUsePacket:function(){_({url:"/pages/index/index"})}});(0,r.InitPage)(y(P,T,h.default));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-landing/index.js'});require("sub-activity-inner/new-landing/index.js");$gwx5_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_8 || [];
function gz$gwx5_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[6],[[7],[3,'supriseCoupon']],[3,'title']])
Z([[2,'==='],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,1]])
Z([3,'coupon-1'])
Z([[8],'coupons',[[6],[[7],[3,'supriseCoupon']],[3,'couponList']]])
Z([3,'coupon'])
Z([[9],[[9],[[8],'buttonName',[[6],[[7],[3,'supriseCoupon']],[3,'buttonName']]],[[8],'showTime',[[6],[[6],[[7],[3,'timeCount']],[1,0]],[3,'showTime']]]],[[8],'threeDay',[[6],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[1,0]],[3,'threeDay']]]])
Z([3,'go-use'])
Z([[2,'==='],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,2]])
Z([3,'coupon-2'])
Z([[9],[[8],'coupons',[[6],[[7],[3,'supriseCoupon']],[3,'couponList']]],[[8],'timeCount',[[7],[3,'timeCount']]]])
Z(z[5])
Z([[8],'buttonName',[[6],[[7],[3,'supriseCoupon']],[3,'buttonName']]])
Z(z[7])
Z([[2,'>'],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,2]])
Z([3,'coupon-n'])
Z(z[10])
Z(z[5])
Z(z[12])
Z(z[7])
Z(z[5])
Z([3,'index'])
Z(z[5])
Z([[7],[3,'coupons']])
Z([3,'coupon.couponConfigId'])
Z([a,[3,'coupon-content '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'coupons']],[3,'length']],[1,2]],[1,'coupon-content-2'],[1,'coupon-content-1']]])
Z([[2,'==='],[[6],[[7],[3,'coupons']],[3,'length']],[1,1]])
Z([[9],[[9],[[8],'showTime',[[6],[[6],[[7],[3,'timeCount']],[[7],[3,'index']]],[3,'showTime']]],[[8],'threeDay',[[6],[[7],[3,'coupon']],[3,'threeDay']]]],[[8],'type',[1,'mult']]])
Z([3,'time-show'])
Z(z[7])
Z([3,'goUse'])
Z([3,'go-use-btn'])
Z([[9],[[9],[[8],'showTime',[[7],[3,'showTime']]],[[8],'threeDay',[[7],[3,'threeDay']]]],[[8],'type',[1,'single']]])
Z(z[28])
Z(z[28])
Z([[2,'&&'],[[7],[3,'showTime']],[[6],[[7],[3,'showTime']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_8=true;
var x=['./sub-activity-inner/new-landing/suprise/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
_rz(z,oH,'class',25,fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,26,fE,oD,gg)){cI.wxVkey=1
}
else{cI.wxVkey=2
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,28,fE,oD,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,27,fE,oD,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,2483)
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,23,xC,e,s,gg,oB,'coupon','index','coupon.couponConfigId')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["go-use"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':go-use'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',30,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,33,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],1,2759)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["time-show"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':time-show'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,35,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx5_XC_8_1()
var oND=_n('view')
_rz(z,oND,'class',0,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,1,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,2,e,s,gg)){aPD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',3,e,s,gg)
var oTD=_v()
_(bSD,oTD)
var xUD=_oz(z,5,e,s,gg)
var oVD=_gd(x[0],xUD,e_,d_)
if(oVD){
var fWD=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oTD.wxXCkey=3
oVD(fWD,fWD,oTD,gg)
gg.f=cur_globalf
}
else _w(xUD,x[0],1,324)
var cXD=_v()
_(bSD,cXD)
var hYD=_oz(z,7,e,s,gg)
var oZD=_gd(x[0],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[0],1,467)
_(aPD,bSD)
}
var tQD=_v()
_(oND,tQD)
if(_oz(z,8,e,s,gg)){tQD.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',9,e,s,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=_oz(z,11,e,s,gg)
var t5D=_gd(x[0],a4D,e_,d_)
if(t5D){
var e6D=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
l3D.wxXCkey=3
t5D(e6D,e6D,l3D,gg)
gg.f=cur_globalf
}
else _w(a4D,x[0],1,742)
var b7D=_v()
_(o2D,b7D)
var o8D=_oz(z,13,e,s,gg)
var x9D=_gd(x[0],o8D,e_,d_)
if(x9D){
var o0D=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
b7D.wxXCkey=3
x9D(o0D,o0D,b7D,gg)
gg.f=cur_globalf
}
else _w(o8D,x[0],1,896)
_(tQD,o2D)
}
var eRD=_v()
_(oND,eRD)
if(_oz(z,14,e,s,gg)){eRD.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',15,e,s,gg)
var cBE=_v()
_(fAE,cBE)
var hCE=_oz(z,17,e,s,gg)
var oDE=_gd(x[0],hCE,e_,d_)
if(oDE){
var cEE=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
cBE.wxXCkey=3
oDE(cEE,cEE,cBE,gg)
gg.f=cur_globalf
}
else _w(hCE,x[0],1,1088)
var oFE=_v()
_(fAE,oFE)
var lGE=_oz(z,19,e,s,gg)
var aHE=_gd(x[0],lGE,e_,d_)
if(aHE){
var tIE=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oFE.wxXCkey=3
aHE(tIE,tIE,oFE,gg)
gg.f=cur_globalf
}
else _w(lGE,x[0],1,1242)
_(eRD,fAE)
}
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(r,oND)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-landing/suprise/index.wxml'] = [$gwx5_XC_8, './sub-activity-inner/new-landing/suprise/index.wxml'];else __wxAppCode__['sub-activity-inner/new-landing/suprise/index.wxml'] = $gwx5_XC_8( './sub-activity-inner/new-landing/suprise/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-landing/suprise/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-landing/suprise/index.js";define("sub-activity-inner/new-landing/suprise/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../utils/timeTool.js"),i=require("../../../api/analytics.js").event,a={properties:{supriseCoupon:{type:Object,value:{}},autoCloseTime:{type:Number,value:-1},from:{type:String,value:""},Lxparams:{type:Object,value:{}}},data:{timeCount:[],isShow:!0},ready:function(){this.handleCouponTimeShow(this.data.supriseCoupon.couponList||[]),this.__log("view","b_waimai_74zvu4h6_mv")},methods:{closeDialog:function(){this.triggerEvent("onCloseSupirseClick")},onCloseClick:function(){this.__log("click","b_waimai_p73hsip6_mc"),this.closeDialog()},goUse:function(){this.__log("click","b_waimai_r0vdyepc_mc"),this.closeDialog()},handleCouponTimeShow:function(e){var i=this;e.forEach((function(e,a){var n=e.threeDay,c=e.etime;if(i.data.timeCount[a]||i.setData(t({},"timeCount[".concat(a,"]"),{})),n){if(!c||Number(c)<0)return;e.countTime=c;var s=(0,o.formatSeconds)({showCountDown:!0,seconds:c,HH_high_limit:72}),r=s.HH,l=s.MM,u=s.SS;i.setData(t({},"timeCount[".concat(a,"].showTime"),[r,l,u])),o.interval.clearInterval(i.countDownInterval),e.countDownInterval=o.interval.setInterval((function(){if(e.countTime-=1,e.countTime<=0)o.interval.clearInterval(e.countDownInterval);else{var n=(0,o.formatSeconds)({seconds:e.countTime,HH_high_limit:72});0===n.DD&&i.setData(t({},"timeCount[".concat(a,"].showTime"),[n.HH,n.MM,n.SS]))}}),1e3)}else i.data.timeCount[a]||i.setData(t({},"timeCount[".concat(a,"]"),{})),i.setData(t({},"timeCount[".concat(a,"].showTime"),"有效期至".concat(c)))}))},__log:function(t,o){try{i({event_type:t,val_bid:o,val_lab:e({cancel_from:this.data.from},this.data.Lxparams)}),console.log("__log 埋点成功",o)}catch(e){console.log("__log 埋点失败",e)}}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(a);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-landing/suprise/index.js'});require("sub-activity-inner/new-landing/suprise/index.js");$gwx5_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_9 || [];
function gz$gwx5_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onNavbarHeightConfirm'])
Z([3,'background-image: url(\x27https://p0.meituan.net/travelcube/941a21d9b2ef6f5280ae0e3eba9b8e7d369143.png\x27); background-size: 750rpx 766rpx; background-position: 0 0'])
Z([3,'我的账户'])
Z([3,'middle'])
Z([3,'font-size:36rpx;letter-spacing:0;line-height:36rpx;font-weight:500;'])
Z([3,'onScroll'])
Z([3,'scrollToLower'])
Z([3,'page-wrapper'])
Z([1,true])
Z([3,'scroll-view'])
Z([1,150])
Z(z[8])
Z([3,'list'])
Z([3,'award-content'])
Z([[7],[3,'sticky']])
Z([[9],[[9],[[9],[[8],'tabNames',[[7],[3,'tabNames']]],[[8],'currAwardStatus',[[7],[3,'currAwardStatus']]]],[[8],'sticky',[1,true]]],[[8],'customNavBarHeight',[[7],[3,'customNavBarHeight']]]])
Z([3,'tab'])
Z([[9],[[9],[[9],[[8],'tabNames',[[7],[3,'tabNames']]],[[8],'currAwardStatus',[[7],[3,'currAwardStatus']]]],[[8],'sticky',[1,false]]],[[8],'customNavBarHeight',[1,0]]])
Z(z[16])
Z([3,'award-list'])
Z([a,[3,'min-height:'],[[7],[3,'minHeight']],[3,'px;']])
Z(z[14])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'list']],[[6],[[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'list']],[3,'length']]])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'invitedTime']])
Z([[7],[3,'Lxparams']])
Z([[7],[3,'item']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'list']],[3,'length']],[1,1]]],[1,'last-award-item-wrap'],[1,'award-item-wrap']])
Z(z[23])
Z([3,'collection-award'])
Z([[2,'!'],[[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'hasMore']]])
Z([[6],[[6],[[7],[3,'tabMap']],[[7],[3,'currAwardStatus']]],[3,'isLoaded']])
Z([[8],'currAwardStatus',[[7],[3,'currAwardStatus']]])
Z([3,'no-award'])
Z([3,'closeRuleDialog'])
Z([[7],[3,'showRuleDialog']])
Z([1,false])
Z(z[16])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_9=true;
var x=['./sub-activity-inner/new-user-coupon/collection_award/index.wxml','../../common/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["tab"]=function(e,s,r,gg){
var z=gz$gwx5_XC_9_1()
var b=x[0]+':tab'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/collection_award/index.wxml"],"",1)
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
d_[x[0]]["no-award"]=function(e,s,r,gg){
var z=gz$gwx5_XC_9_1()
var b=x[0]+':no-award'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/collection_award/index.wxml"],"",1)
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
var z=gz$gwx5_XC_9_1()
var bKE=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var oLE=_mz(z,'nav-bar',['showBack',-1,'bind:onNavbarHeightConfirm',0,'navStyle',1,'title',1,'titlePlace',2,'titleStyle',3],[],e,s,gg)
_(r,oLE)
var xME=_mz(z,'scroll-view',['bind:scroll',5,'bindscrolltolower',1,'class',2,'enhanced',3,'id',4,'lowerThreshold',5,'scrollY',6,'type',7],[],e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',13,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,14,e,s,gg)){fOE.wxVkey=1
var cPE=_v()
_(fOE,cPE)
var hQE=_oz(z,16,e,s,gg)
var oRE=_gd(x[0],hQE,e_,d_)
if(oRE){
var cSE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
cPE.wxXCkey=3
oRE(cSE,cSE,cPE,gg)
gg.f=cur_globalf
}
else _w(hQE,x[0],1,2119)
}
else{fOE.wxVkey=2
var oTE=_v()
_(fOE,oTE)
var lUE=_oz(z,18,e,s,gg)
var aVE=_gd(x[0],lUE,e_,d_)
if(aVE){
var tWE=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oTE.wxXCkey=3
aVE(tWE,tWE,oTE,gg)
gg.f=cur_globalf
}
else _w(lUE,x[0],1,2249)
}
var eXE=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,21,e,s,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,22,e,s,gg)){oZE.wxVkey=1
var o2E=_v()
_(oZE,o2E)
var f3E=function(h5E,c4E,o6E,gg){
var o8E=_mz(z,'award-item',['listItem',-1,'Lxparams',26,'awardItem',1,'class',2,'index',3,'sourceFrom',4],[],h5E,c4E,gg)
_(o6E,o8E)
return o6E
}
o2E.wxXCkey=4
_2z(z,24,f3E,e,s,gg,o2E,'item','{{index}}','{{item.invitedTime}}')
var x1E=_v()
_(oZE,x1E)
if(_oz(z,31,e,s,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
}
else if(_oz(z,32,e,s,gg)){oZE.wxVkey=2
var l9E=_v()
_(oZE,l9E)
var a0E=_oz(z,34,e,s,gg)
var tAF=_gd(x[0],a0E,e_,d_)
if(tAF){
var eBF=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
l9E.wxXCkey=3
tAF(eBF,eBF,l9E,gg)
gg.f=cur_globalf
}
else _w(a0E,x[0],1,3057)
}
bYE.wxXCkey=1
oZE.wxXCkey=1
oZE.wxXCkey=3
_(oNE,eXE)
fOE.wxXCkey=1
_(xME,oNE)
_(r,xME)
var bCF=_mz(z,'common-dialog',['bind:closeDialog',35,'show',1,'showClose',2],[],e,s,gg)
_(r,bCF)
bKE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/collection_award/index.wxml'] = [$gwx5_XC_9, './sub-activity-inner/new-user-coupon/collection_award/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/collection_award/index.wxml'] = $gwx5_XC_9( './sub-activity-inner/new-user-coupon/collection_award/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/collection_award/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/collection_award/index.js";define("sub-activity-inner/new-user-coupon/collection_award/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../api/index.js"),r=t(require("./log.js")),n=require("../../../constants.js"),s=t(require("../../../utils/business/errorInfoReport.js")),o=t(require("../../../utils/throttle.js")),c=t(require("../../../utils/rpxTranslate.js")),u=require("../../../adapter/index.js"),d=require("../../../pages/base.js"),h=require("../../../utils/mix.js"),l=u.wxAPI.navigateTo,g=(0,c.default)(604,"px"),p=d({data:{currAwardStatus:1,tabNames:["邀请中","邀请成功","邀请失败"],tabMap:{1:{hasMore:!0,list:[],isLoaded:!1},2:{hasMore:!0,list:[],isLoaded:!1},3:{hasMore:!0,list:[],isLoaded:!1}},Lxparams:{},activityInfo:{withDrawBtnGray:!0},showRuleDialog:!1,sticky:!1,navHeight:160,minHeight:1080,customNavBarHeight:0},pageInfo:null,onLoad:function(t){var e=this,a=t.activityUuid,i=t.inviteShareInfo,r=t.channel_id,n=t.rule_id,s=t.status,o=t.abtest,c=t.activity_user_type,u=t.cancel_from,d=t.teamId;s&&2===Number(s)&&this.setData({currAwardStatus:Number(s)}),this.channel_id=r||-999,this.rule_id=n||-999,this.abtest=o||-999,this.activity_user_type=c||-999,this.cancel_from=u||-999,this.teamId=d||-999,this.pageInfo={1:{pageSize:10,pageIndex:1,isLoading:!1},2:{pageSize:10,pageIndex:1,isLoading:!1},3:{pageSize:10,pageIndex:1,isLoading:!1}},this.inviteShareInfo=i,this.loading(!1),this.activityUuid=a,wx.hideShareMenu();var h=this.data.currAwardStatus,l=this.pageInfo;this.getMyWalletInfo(!0),this.getAwardList({status:h,pageSize:l[h].pageSize,pageIndex:l[h].pageIndex});try{wx.createSelectorQuery().in(this).select("#scroll-view").node().exec((function(t){Array.isArray(t)&&t.length>0&&t[0]&&t[0].node&&(e.scrollViewCtx=t[0].node)}))}catch(t){}},onShow:function(){this.__PV()},onHide:function(){},onShareAppMessage:function(t){var e=t.target.dataset.index,a=this.data,i=a.tabMap,r=a.currAwardStatus,s=i["".concat(r)].list[e];if(s){var o=s.teamId,c=s.activityUuid,u=s.shareTitle,d=s.shareImage;return{title:u,path:"".concat(n.URL_PREFIX,"/sub-activity/new-user-coupon/index/index?activityUuid=").concat(c,"&teamId=").concat(o,"&from=1&channel_id=").concat(this.channel_id,"&rule_id=").concat(this.rule_id,"&g_source=sg_411"),imageUrl:d}}if(this.inviteShareInfo){var h={};try{h=JSON.parse(this.inviteShareInfo||"{}")}catch(t){}var l=h,g=l.teamId,p=l.activityUuid,f=l.shareTitle,v=l.shareImage;return{title:f,path:"".concat(n.URL_PREFIX,"/sub-activity/new-user-coupon/index/index?activityUuid=").concat(p,"&teamId=").concat(g,"&from=1&channel_id=").concat(this.channel_id,"&rule_id=").concat(this.rule_id,"&g_source=sg_411"),imageUrl:v}}},onScroll:(0,o.default)((function(t){var e=t.detail.scrollTop;this.setData({sticky:e>=g})})),switchAward:function(t){var e=t.currentTarget.dataset.status;this.setData({currAwardStatus:Number(e)}),this.__tabSwitchLog();var a=this.getList(Number(e));a&&a.length||this.getAwardList({status:Number(e),pageSize:this.pageInfo[e].pageSize,pageIndex:this.pageInfo[e].pageIndex}),this.data.sticky&&this.scrollViewCtx&&this.scrollViewCtx.scrollTo({top:Math.round(g+2),animated:!1})},scrollToLower:function(){var t=this.data.currAwardStatus,e=this.pageInfo;this.getAwardList({status:Number(t),pageSize:e[t].pageSize,pageIndex:e[t].pageIndex})},setPageIndex:function(t,e){var a=this.pageInfo["".concat(t)];this.pageInfo[t]={pageIndex:a.pageSize+a.pageIndex,pageSize:a.pageSize,info:e}},getNextPage:function(t){return this.data.tabMap["".concat(t)].hasMore},getList:function(t){return this.data.tabMap["".concat(t)].list},setList:function(t,e,a){var i=this.data.tabMap;i["".concat(t)]={hasMore:a,list:i["".concat(t)].list.concat(e),isLoaded:!0},this.setData({Lxparams:{activity_id:this.activityUuid,channel_id:this.channel_id,rule_id:this.rule_id,abtest:this.abtest,activity_user_type:this.activity_user_type,cancel_from:this.cancel_from,teamId:this.teamId},tabMap:i})},getAwardList:function(t){var r=this;return a(e().mark((function a(){var n,s,o,c,u,d,h,l,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.status,s=t.pageSize,o=t.pageIndex,c=t.isReload,u=void 0!==c&&c,e.prev=1,!r.pageInfo["".concat(n)].isLoading&&r.getNextPage(n)||u){e.next=4;break}return e.abrupt("return");case 4:return r.pageInfo["".concat(n)].isLoading=!0,e.next=7,(0,i.inviteOverhistory)({from:o,limit:s,status:n},"GET");case 7:d=e.sent,h=d.inviteHistory,l=d.pageInfo,g=d.pageInfo.hasMore,r.setPageIndex(n,l),r.setList(n,h,g),r.pageInfo["".concat(n)].isLoading=!1,e.next=19;break;case 16:e.prev=16,e.t0=e.catch(1),r.pageInfo["".concat(n)].isLoading=!1;case 19:case"end":return e.stop()}}),a,null,[[1,16]])})))()},getMyWalletInfo:function(t){var r=this;return a(e().mark((function a(){var n,o,c,d,h,l,g,p,f,v,I,m,x,w;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,i.inviteMyWallet)("","GET");case 3:n=e.sent,o=n.myProcess,c=n.amount,d=n.ruleText,h=n.withdrawThreshold,s.default.raptorSetMetric("SGGetMyWalletInfoApiSuccess",1),g=(l=o||{}).totalAmount,p=l.onTheWay,f=l.onTheWayText,v=l.withdrawnAmount,m=(I=h?h>c:c<.3)?"满".concat(h||.3,"元即可提现"):"提现至微信钱包",r.setData({activityInfo:{myProcess:{totalAmount:g||"0",onTheWay:p||"0",onTheWayText:f||"",withdrawnAmount:v||"0"},withDrawBtnGray:I,withDrawBtnText:m,amount:c||"0",ruleText:d}},(function(){s.default.raptorSetMetric("SGGetMyWalletInfoRenderedSuccess",1)})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(0),e.t0.code&&(x=e.t0.code,w=e.t0.msg,s.default.raptorSetMetric("SGGetMyWalletInfoApiFail",1,{code:x,msg:w}),5===x?(0,u.Login)():r.toast({message:"请求异常，请稍后重试"}));case 18:return e.prev=18,t&&r.btnLxView(),e.finish(18);case 21:case"end":return e.stop()}}),a,null,[[0,15,18,21]])})))()},onClickCash:function(){var t=this;return a(e().mark((function a(){var r,n,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.btnLxClick(),!t.data.activityInfo.withDrawBtnGray){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,(0,i.inviteWithDraw)("","GET");case 6:r=e.sent,t.toast({message:r||"提现成功，待到账"}),t.pageReload(),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(3),e.t0.code?(n=e.t0.code,o=e.t0.msg,s.default.raptorSetMetric("SGinviteWithDrawApiFail",1,{code:n,msg:o}),t.toast({message:o})):(c=e.t0 instanceof Error?"".concat(e.t0):e.t0,s.default.reportErrorInfo("sg-invite-withdraw-js-error",c));case 14:case"end":return e.stop()}}),a,null,[[3,11]])})))()},openRuleDialog:function(){this.setData({showRuleDialog:!0})},closeRuleDialog:function(){this.setData({showRuleDialog:!1})},goToMyWallet:function(){l({url:"/sub-activity-inner/new-user-coupon/my-wallet/index"})},pageReload:function(){var t=this.data.currAwardStatus;this.pageInfo={1:{pageSize:10,pageIndex:1,isLoading:!1},2:{pageSize:10,pageIndex:1,isLoading:!1},3:{pageSize:10,pageIndex:1,isLoading:!1}},this.setData({tabMap:{1:{hasMore:!0,list:[],isLoaded:!1},2:{hasMore:!0,list:[],isLoaded:!1},3:{hasMore:!0,list:[],isLoaded:!1}}}),this.getAwardList({status:Number(t),pageSize:this.pageInfo[t].pageSize,pageIndex:this.pageInfo[t].pageIndex,isReload:!0}),this.getMyWalletInfo()},onNavbarHeightConfirm:function(t){var e=t.detail.height,a=wx.getSystemInfoSync(),i=a.screenHeight,r=a.statusBarHeight,n=Math.round(i-(e+r));"skyline"===this.renderer&&(n=Math.round(n+e)),this.setData({customNavBarHeight:e,minHeight:n})}});(0,u.InitPage)(h(p,r.default));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/collection_award/index.js'});require("sub-activity-inner/new-user-coupon/collection_award/index.js");$gwx5_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_10 || [];
function gz$gwx5_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'act-info-new-wraper'])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'startStatus']],[1,0]])
Z([[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']])
Z([3,'share-goods-poi'])
Z([[9],[[9],[[9],[[9],[[8],'key',[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']]],[[8],'notification',[[6],[[7],[3,'activityInfo']],[3,'notification']]]],[[8],'inviteTipsArray',[[7],[3,'inviteTipsArray']]]],[[8],'hasAnimation',[[7],[3,'hasAnimation']]]],[[8],'animationTime',[[7],[3,'animationTime']]]])
Z([3,'notification'])
Z([[9],[[8],'carouselList',[[6],[[7],[3,'activityInfo']],[3,'carouselList']]],[[8],'key',[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']]]])
Z([3,'new-swiper'])
Z([[7],[3,'showScanQrcode']])
Z([[7],[3,'Lxparams']])
Z([3,'closeScanQrcode'])
Z([[7],[3,'qrcodeUrl']])
Z([3,'closeNewUserTips'])
Z([[7],[3,'showNewUserTips']])
Z([1,false])
Z([3,'closeNotification'])
Z([[7],[3,'notificationShow']])
Z([[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']])
Z([3,'share-goods-poi-award-list'])
Z([3,'goToMyWallet'])
Z([3,'share-goods-poi-award-item'])
Z([3,'carsh'])
Z([[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'gift']],[3,'cnt']])
Z([3,'scroll-number'])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'gift']],[3,'cnt']],[1,0]],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'gift']],[3,'tips']]])
Z(z[19])
Z(z[20])
Z([3,'award'])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'progress']],[3,'cnt']],[1,9999]])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'progress']],[3,'cnt']],[1,0]],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'giftInfo']],[3,'progress']],[3,'tips']]])
Z(z[7])
Z([[2,'&&'],[[7],[3,'carouselList']],[[6],[[7],[3,'carouselList']],[3,'length']]])
Z(z[5])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'notification']],[[6],[[7],[3,'notification']],[3,'summary']]],[[6],[[7],[3,'notification']],[3,'detail']]])
Z([3,'showNotification'])
Z([a,[3,'notification-container notification-container-'],[[7],[3,'key']]])
Z([[2,'>'],[[6],[[7],[3,'inviteTipsArray']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_10=true;
var x=['./sub-activity-inner/new-user-coupon/components/act-info/index.wxml'];d_[x[0]]={}
d_[x[0]]["new-swiper"]=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var b=x[0]+':new-swiper'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/components/act-info/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["notification"]=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var b=x[0]+':notification'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/components/act-info/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,33,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bind:tap',34,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,36,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var xEF=_n('view')
_rz(z,xEF,'class',0,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,1,e,s,gg)){oFF.wxVkey=1
var hIF=_v()
_(oFF,hIF)
if(_oz(z,2,e,s,gg)){hIF.wxVkey=1
var oJF=_n('view')
_rz(z,oJF,'class',3,e,s,gg)
var cKF=_v()
_(oJF,cKF)
var oLF=_oz(z,5,e,s,gg)
var lMF=_gd(x[0],oLF,e_,d_)
if(lMF){
var aNF=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
cKF.wxXCkey=3
lMF(aNF,aNF,cKF,gg)
gg.f=cur_globalf
}
else _w(oLF,x[0],1,188)
var tOF=_v()
_(oJF,tOF)
var ePF=_oz(z,7,e,s,gg)
var bQF=_gd(x[0],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[0],1,1383)
_(hIF,oJF)
}
hIF.wxXCkey=1
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,8,e,s,gg)){fGF.wxVkey=1
var xSF=_mz(z,'qrcode-module',['Lxparams',9,'bind:closeDialog',1,'qrcodeUrl',2],[],e,s,gg)
_(fGF,xSF)
}
var oTF=_mz(z,'common-dialog',['bind:closeDialog',12,'show',1,'showClose',2],[],e,s,gg)
_(xEF,oTF)
var fUF=_mz(z,'common-dialog',['bind:closeDialog',15,'show',1],[],e,s,gg)
_(xEF,fUF)
var cHF=_v()
_(xEF,cHF)
if(_oz(z,17,e,s,gg)){cHF.wxVkey=1
var cVF=_n('view')
_rz(z,cVF,'class',18,e,s,gg)
var hWF=_mz(z,'view',['bind:tap',19,'class',1,'data-type',2],[],e,s,gg)
var cYF=_mz(z,'scroll-number',['awardAmount',22,'id',1],[],e,s,gg)
_(hWF,cYF)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,24,e,s,gg)){oXF.wxVkey=1
}
oXF.wxXCkey=1
_(cVF,hWF)
var oZF=_mz(z,'view',['bind:tap',25,'class',1,'data-type',2],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,28,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,29,e,s,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
_(cVF,oZF)
_(cHF,cVF)
}
oFF.wxXCkey=1
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/index.wxml'] = [$gwx5_XC_10, './sub-activity-inner/new-user-coupon/components/act-info/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/index.wxml'] = $gwx5_XC_10( './sub-activity-inner/new-user-coupon/components/act-info/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/act-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/act-info/index.js";define("sub-activity-inner/new-user-coupon/components/act-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../view_click.js")),n=e(require("../../../../utils/mix.js")),r=require("../../../../adapter/index.js"),o=e(require("../../../../utils/business/errorInfoReport.js")),c=e(require("../../../../utils/rpxTranslate.js")),s=e(require("../../../../utils/throttle.js")),u=require("../../../../constants.js"),l=u.isMMP,d=u.NAME,p=require("../../../../api/index.js").inviteQrcode,m=r.wxAPI.navigateTo,w=r.wxAPI.switchTab,f={properties:{activityInfo:{type:Object,value:{}},baseInfo:{type:Object,value:{}},friendQrcodeUrl:{type:String,value:""},Lxparams:{type:Object,value:{}},navbarHeight:{type:Number},navbarHeightrpx:{type:Number},inviteShareInfo:{type:Object,value:{}}},data:{isMMP:l,ruleShow:!1,showScanQrcode:!1,showNewUserTips:!1,notificationShow:!1,inviteTipsArray:[1],hasAnimation:!1,currentSwiperIndex:0},ready:function(){var e=this.data.activityInfo,i=e.notification,t=i.summary,a=i.detail;e&&e.inviteShareInfo&&(this._lxViewClick("view","b_waimai_s124sec2_mv",{btn_type:1,share_type:"share_coupon"}),this._lxViewClick("view","b_waimai_s124sec2_mv",{btn_type:2}),a&&t&&(this.animateNotification(),this._lxViewClick("view","b_waimai_lh26zyyg_mv"))),this.getScrollNumberPosition()},methods:{onClickOwnerGive:function(){this._lxViewClick("click","b_waimai_s124sec2_mc",{button_type:4})},goToMyWallet:(0,s.default)((function(){var e=this.data.Lxparams,i=e.abtest,t=e.activity_user_type,a=e.cancel_from,n=e.channel_id,r=e.rule_id,o=e.teamId,c=this.data.activityInfo.giftInfo.progress.status;this._lxViewClick("click","b_waimai_31j9zjyc_mc"),m({url:"/sub-activity-inner/new-user-coupon/collection_award/index?activityUuid=".concat(this.data.activityUuid,"&inviteShareInfo=").concat(JSON.stringify(this.data.inviteShareInfo||""),"&channel_id=").concat(n,"&rule_id=").concat(r,"&status=").concat(c,"&abtest=").concat(i,"&activity_user_type=").concat(t,"&cancel_from=").concat(a,"&teamId=").concat(o)})}),300),getQrcodeType:function(){return d},getQrcode:function(e){var a=this;return t(i().mark((function t(){var n,r,c,s,u,l,d,m,w,f;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,n=a.data.activityInfo.inviteShareInfo,r=n.activityUuid,c=n.teamId,s="shareGoodsPoi"===a.data.activityInfo.pageAndGift.key?"inviteOverBookEntrancePoi":"inviteOverBook",u={activityUuid:r,teamId:c,activityName:s,from:"scan"===e?4:3,type:a.getQrcodeType(),rule_id:a.data.Lxparams.rule_id,channel_id:a.data.Lxparams.channel_id},"shareGoodsPoi"===a.data.activityInfo.pageAndGift.key&&(u.share_type="share_coupon"),i.next=7,p(u);case 7:l=i.sent,d=l.qrcodeUrl,"scan"===e?(a.setData({qrcodeUrl:d||{},showScanQrcode:!0}),a._lxViewClick("view","b_waimai_706kk9io_mv")):a.setData({friendQrcodeUrl:d||{}}),i.next=15;break;case 12:i.prev=12,i.t0=i.catch(0),i.t0.code?(m=i.t0.code,w=i.t0.msg,o.default.raptorSetMetric("SGInviteQrCodeApiFail",1,{code:m,msg:w})):(f=i.t0 instanceof Error?"".concat(i.t0):i.t0,o.default.reportErrorInfo("sg-invite-qrcode-js-error",f));case 15:case"end":return i.stop()}}),t,null,[[0,12]])})))()},mmpNav:function(e){var i={group:"imeituan://www.meituan.com/web?url=",waimai:"meituanwaimai://waimai.meituan.com/browser?inner_url=",groupTurbo:"imeituan://www.meituan.com/web?url=",groupTiny:"imeituan://www.meituan.com/web?url="},t=wx.getSystemInfoSync().app,a=i[t]?i[t]+encodeURIComponent(e):i.group+encodeURIComponent(e);wx.openLink({url:a})},isMpTabPage:function(e){return!!e&&!!["/pages/index/index","/pages/orders/orders","/pages/mine/mine"].find((function(i){return e.indexOf(i)>-1}))},getWebUrl:function(e){0===e.indexOf("https://")&&m({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1})},getWebUrlNew:function(e){if(0===e.indexOf("https://"))m({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1});else if(this.isMpTabPage(e))w({url:e});else{m({url:e,notNeedAdapter:!1})}},onClickShare:function(){this._lxViewClick("click","b_waimai_s124sec2_mc",{btn_type:1,share_type:"share_coupon"})},onShowScanQrcode:function(){this._lxViewClick("click","b_waimai_s124sec2_mc",{btn_type:2}),this.getQrcode("scan")},onShowScanFriendQrcode:function(){var e=this.data.activityInfo;e&&e.inviteShareInfo&&this._lxViewClick("view","b_waimai_s124sec2_mv",{btn_type:3})},onClickScanFriendQrcode:function(){this._lxViewClick("click","b_waimai_s124sec2_mc",{btn_type:3})},closeScanQrcode:function(){this._lxViewClick("click","b_waimai_706kk9io_mc"),this.setData({showScanQrcode:!1})},showNewUserTips:function(){this._lxViewClick("click","b_waimai_n5cioq9s_mc"),this.setData({showNewUserTips:!0})},closeNewUserTips:function(){this.setData({showNewUserTips:!1})},toggleCouponModule:function(){this.data.packUpCouponModule&&this.setData({packUpCouponModule:!1})},showNotification:function(){this._lxViewClick("click","b_waimai_lh26zyyg_mc"),this.setData({notificationShow:!0})},closeNotification:function(){this.setData({notificationShow:!1})},animateNotification:function(){var e=this;setTimeout((function(){e.createSelectorQuery().select(".notification-center").fields({size:!0},(function(i){if(i){var t=(0,c.default)(i.width,"rpx");t>700&&e.setData({hasAnimation:!0,animationTime:20*t/80,inviteTipsArray:new Array(20).fill(1)})}})).exec()}),1e3)},getScrollNumberPosition:function(){var e=this;this.createSelectorQuery().select("#scroll-number").boundingClientRect((function(i){i?e.triggerEvent("getScrollNumberPosition",i):e.triggerEvent("getScrollNumberPosition",{top:860,left:80})})).exec()}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,n.default)(f,a.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/act-info/index.js'});require("sub-activity-inner/new-user-coupon/components/act-info/index.js");$gwx5_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_11 || [];
function gz$gwx5_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'award-amount-warpper'])
Z([[7],[3,'showFloat']])
Z([[2,'>'],[[6],[[7],[3,'lastNumArr']],[3,'length']],[1,0]])
Z([[2,'>='],[[7],[3,'awardAmount']],[1,9999]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_11=true;
var x=['./sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_11_1()
var e4F=_n('view')
_rz(z,e4F,'class',0,e,s,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,1,e,s,gg)){b5F.wxVkey=1
}
var o6F=_v()
_(e4F,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(e4F,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
}
b5F.wxXCkey=1
o6F.wxXCkey=1
x7F.wxXCkey=1
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'] = [$gwx5_XC_11, './sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'] = $gwx5_XC_11( './sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js";define("sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[],properties:{awardAmount:{type:Number,value:0,observer:function(t){t>=9999?this.setData({firstNumber:9999,lastNumber:0,lastNumArr:[]}):this.data.lastNumArr.length>0&&this.setLastNumArr(t)}}},data:{firstNumber:0,lastNumArr:[],animationData:{},lastNumber:0,showFloat:!1},lifetimes:{ready:function(){var t=this.data,e=t.lastNumArr,a=t.awardAmount,r=this.splitNumber(a);e.push(r[1]),this.setData({lastNumArr:e,firstNumber:r[0],lastNumber:r[1]}),this.getNumberTop()}},methods:{getNumberTop:function(){var t=this;this.createSelectorQuery().select(".scroll-num-wrapper").boundingClientRect((function(e){e&&e.height&&(t.numberHeight=e.height)})).exec()},changeFirstNum:function(){var t=this,e=this.setFirstNumChangeTime(),a=setTimeout((function(){var e=t.data.awardAmount,r=t.splitNumber(e);t.setData({firstNumber:r[0]}),clearTimeout(a)}),e)},splitNumber:function(t){if(!t)return[0,0];var e=t.toString().split(".");return[Number(e[0]),e.length>1?Number(e[1]):0]},setFirstNumChangeTime:function(){var t=this.data.lastNumArr,e=t.indexOf(0);return 0===t[0]&&0===t[t.length-1]||-1===e?200*(t.length-1):200*e},animateNumber:function(){var t=this,e=wx.createAnimation({duration:0,timingFunction:"linear"}),a=this.data.lastNumArr.length-1,r=-this.numberHeight*a,i=setTimeout((function(){e.matrix(1,0,0,1,0,r).step({duration:200*a}),t.setData({animationData:e.export()},(function(){t.changeFirstNum()})),clearTimeout(i)}),500)},setLastNumArr:function(t){var e=this,a=[],r=this.data.lastNumber,i=this.splitNumber(t)[1],n=i===r?r+1:r,s=wx.createAnimation({duration:0,timingFunction:"linear"});i===r&&a.push(i);for(var u=n;u<=n+10&&(a.push(u%10),u%10!==i);u++);s.matrix(1,0,0,1,0,0).step(),this.setData({lastNumArr:a,lastNumber:i,animationData:s.export()},(function(){e.animateNumber()}))},onTransitionEnd:function(){var t=this;this.setData({showFloat:!0});var e=setTimeout((function(){t.setData({showFloat:!1}),clearTimeout(e)}),5e3)}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js'});require("sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js");$gwx5_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_12 || [];
function gz$gwx5_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_12=true;
var x=['./sub-activity-inner/new-user-coupon/components/act-over/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-over/index.wxml'] = [$gwx5_XC_12, './sub-activity-inner/new-user-coupon/components/act-over/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-over/index.wxml'] = $gwx5_XC_12( './sub-activity-inner/new-user-coupon/components/act-over/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/act-over/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/act-over/index.js";define("sub-activity-inner/new-user-coupon/components/act-over/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../utils/mix.js")),r={properties:{type:{type:String,value:""},errorMsg:{type:String,value:"城市无活动"}},data:{},attached:function(){},methods:{}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,e.default)(r));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/act-over/index.js'});require("sub-activity-inner/new-user-coupon/components/act-over/index.js");$gwx5_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_13 || [];
function gz$gwx5_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([1,true])
Z([3,'dialog-box'])
Z([[7],[3,'maskVisible']])
Z([[7],[3,'canShowAnimationDialogBackground']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_13=true;
var x=['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_13_1()
var c0F=_mz(z,'view',['bind:tap',0,'catch:touchmove',1,'class',1],[],e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,3,e,s,gg)){hAG.wxVkey=1
var oBG=_v()
_(hAG,oBG)
if(_oz(z,4,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
}
hAG.wxXCkey=1
_(r,c0F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'] = [$gwx5_XC_13, './sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'] = $gwx5_XC_13( './sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/animation-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/animation-dialog/index.js";define("sub-activity-inner/new-user-coupon/components/animation-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/throttle.js")),i=e(require("../../view_click.js")),a=e(require("../../../../utils/mix.js")),n={properties:{displayPop:Object,scrollNumberPosition:Object,Lxparams:Object,canShowAnimationDialogBackground:Boolean},data:{num:3,redPacketStyle:"",maskVisible:!0},attached:function(){var e=this,t=((this.properties||{}).displayPop||{}).key,i=this.getPopType(t);this._lxViewClick("view","b_waimai_nve4s7bf_mv",{pop_type:i}),this.t=setTimeout((function(){e.interval=setInterval((function(){if(e.data.num<=0)return e.setData({num:0}),void e.onClick();e.setData({num:e.data.num-1})}),1e3),clearTimeout(e.t)}),1e3)},methods:{getPopType:function(e){switch(e){case"firstShare":return"share";case"entranceTask":return"kingkong";case"firstVisitor":return"order";default:return"-999"}},playRedPacketAnimation:function(){var e=this;this.createSelectorQuery().select("#red-packet-icon").boundingClientRect((function(t){if(t){var i=t.top,a=t.left,n=e.properties.scrollNumberPosition,r=n.top,o=n.left;e.setData({redPacketStyle:"--startX:".concat(a,"px;--startY:").concat(i,"px;--endX:").concat(o,"px;--endY:").concat(r,"px"),maskVisible:!1})}})).exec()},onClick:(0,t.default)((function(e){clearTimeout(this.t),clearInterval(this.interval);var t=((this.properties||{}).displayPop||{}).key,i=this.getPopType(t);e&&this._lxViewClick("click",e,{pop_type:i}),this.triggerEvent("closeAnimationDialog",{key:t})}),50),onCloseBtnClick:function(){this.onClick("b_waimai_z4tg9070_mc")},onRedPacketClick:function(){this.onClick("b_waimai_nve4s7bf_mc")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,a.default)(n,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/animation-dialog/index.js'});require("sub-activity-inner/new-user-coupon/components/animation-dialog/index.js");$gwx5_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_14 || [];
function gz$gwx5_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'award-item award-item-'],[[7],[3,'sourceFrom']]])
Z([3,'item-middle'])
Z([[2,'?:'],[[7],[3,'sourceFrom']],[1,'margin-left: 12rpx; width: 365rpx;'],[1,'']])
Z([[6],[[7],[3,'_awardItem']],[3,'moneyTag']])
Z([[6],[[7],[3,'_awardItem']],[3,'invitedTime']])
Z([[6],[[7],[3,'_awardItem']],[3,'subDesc']])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'_awardItem']],[3,'status']],[1,8]],[[2,'!'],[[6],[[7],[3,'_awardItem']],[3,'canJoin']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_14=true;
var x=['./sub-activity-inner/new-user-coupon/components/award-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_14_1()
var oDG=_n('view')
_rz(z,oDG,'class',0,e,s,gg)
var aFG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,3,e,s,gg)){tGG.wxVkey=1
}
var eHG=_v()
_(aFG,eHG)
if(_oz(z,4,e,s,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(aFG,bIG)
if(_oz(z,5,e,s,gg)){bIG.wxVkey=1
}
tGG.wxXCkey=1
eHG.wxXCkey=1
bIG.wxXCkey=1
_(oDG,aFG)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,6,e,s,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
_(r,oDG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/award-item/index.wxml'] = [$gwx5_XC_14, './sub-activity-inner/new-user-coupon/components/award-item/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/award-item/index.wxml'] = $gwx5_XC_14( './sub-activity-inner/new-user-coupon/components/award-item/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/award-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/award-item/index.js";define("sub-activity-inner/new-user-coupon/components/award-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../constants.js").isMMP,a=require("../../../../api/analytics.js").event,i={properties:{index:{type:Number,value:0},awardItem:{type:Object,value:{},observer:function(t){t&&(t.formatTime=this.formatTime(t.invitedTime),t.mainDesc=this.getMainDesc(t.mainDesc,t.status),this.setData({_awardItem:t}))}},Lxparams:{type:Object,value:{}},statusMap:{type:Object,value:{1:{text:"接受邀请",btn:"提醒好友",btnActive:!0},2:{text:"完成订单"},3:{text:"邀请成功"},4:{text:"邀请失败",btn:"邀请失败"},5:{text:"邀请失败",btn:"邀请失败"},6:{text:"邀请失败",btn:"邀请失败"},7:{text:"邀请失败",btn:"邀请失败"},8:{text:"邀请失败",btn:"重新邀请",btnActive:!0},9:{text:"邀请失败",btn:"邀请失败"},10:{text:"邀请失败",btn:"邀请失败"},11:{text:"邀请失败",btn:"邀请失败"},15:{text:"邀请失败",btn:"邀请失败"},16:{text:"邀请失败",btn:"邀请失败"}}},sourceFrom:{type:String,value:""}},data:{isMMP:e,_awardItem:null,formatTime:"",mainDesc:""},ready:function(){var t=this.data.awardItem;t&&(t.formatTime=this.formatTime(t.invitedTime),t.mainDesc=this.getMainDesc(t.mainDesc,t.status),this.setData({_awardItem:t})),this.bindShowLog()},methods:{add0:function(t){return t<10?"0".concat(t):t},getMainDesc:function(t,e){return this.data.sourceFrom&&t&&2===e&&"string"==typeof t?t.split("\n"):t},formatTime:function(t){var e=new Date(1e3*Number(t)),a=e.getFullYear(),i=e.getMonth()+1,s=e.getDate(),r=e.getHours(),n=e.getMinutes(),c=e.getSeconds();return this.properties.sourceFrom?"".concat(a,".").concat(this.add0(i),".").concat(this.add0(s)," ").concat(this.add0(r),":").concat(this.add0(n)):"".concat(a,".").concat(this.add0(i),".").concat(this.add0(s)," ").concat(this.add0(r),":").concat(this.add0(n),":").concat(this.add0(c))},clickAward:function(){this._awardLxReport("click","b_waimai_zf9joc27_mc")},bindShowLog:function(){var t=this;this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".page-container").relativeToViewport().observe(".award-item",(function(){t._awardLxReport("view","b_waimai_zf9joc27_mv"),t.showObservers.disconnect()}))}catch(t){console.error("监听模块曝光失败",t)}},_awardLxReport:function(e,i){var s=this.properties.awardItem.status,r=this.data.Lxparams;1!==s&&8!==s||a({event_type:e,val_bid:i,val_lab:t(t({custom:t(t({},r),{},{btn_type:1===s?1:2})},r),{},{btn_type:1===s?1:2})})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(i);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/award-item/index.js'});require("sub-activity-inner/new-user-coupon/components/award-item/index.js");$gwx5_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_15 || [];
function gz$gwx5_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_15=true;
var x=['./sub-activity-inner/new-user-coupon/components/bitc-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/bitc-image/index.wxml'] = [$gwx5_XC_15, './sub-activity-inner/new-user-coupon/components/bitc-image/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/bitc-image/index.wxml'] = $gwx5_XC_15( './sub-activity-inner/new-user-coupon/components/bitc-image/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/bitc-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/bitc-image/index.js";define("sub-activity-inner/new-user-coupon/components/bitc-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{src:{type:String,value:""},webpConf:{type:Object,value:{width:"",height:""}},isBlockImg:{type:Boolean,value:!1}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/bitc-image/index.js'});require("sub-activity-inner/new-user-coupon/components/bitc-image/index.js");$gwx5_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_16 || [];
function gz$gwx5_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_16=true;
var x=['./sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.wxml'] = [$gwx5_XC_16, './sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.wxml'] = $gwx5_XC_16( './sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/find-entrance-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.js";define("sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../adapter/index.js"),l=require("../../../../utils/nav.js"),t=e(require("../../../../utils/mix.js")),r=e(require("../../view_click.js")),a=i.wxAPI.switchTab,u={behaviors:[],properties:{layerInfo:{type:Object,value:null},showOverlayModule:{type:Boolean,value:!1},lxparams:{type:Object,value:null},canCloseCurrentPage:{type:Boolean,value:!0}},lifetimes:{attached:function(){this._lxViewClick("view","b_waimai_f3rtfiuj_mv")}},methods:{goIndex:function(){this._lxViewClick("click","b_waimai_f3rtfiuj_mc"),a({url:l.HOME_URL.sgmp}),this.closeOverlayModule()},close:function(){this._lxViewClick("click","b_waimai_f3rtfiuj_mc"),this.closeOverlayModule()},closeOverlayModule:function(){this.triggerEvent("closeOverlayModule")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(u,r.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.js'});require("sub-activity-inner/new-user-coupon/components/find-entrance-layer/index.js");$gwx5_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_17 || [];
function gz$gwx5_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeShowMsgDialog'])
Z([[7],[3,'isShowInviteOverTimeDialog']])
Z([a,[3,'invite-dialog-wrap invite-dialog-wrap-'],[[6],[[7],[3,'displayPop']],[3,'key']]])
Z([3,'member-wrap'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'displayPop']],[3,'invitees']])
Z(z[4])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'>'],[[6],[[6],[[7],[3,'displayPop']],[3,'invitees']],[3,'length']],[1,2]])
Z(z[0])
Z([3,'invite-button-wrap'])
Z([3,'isButton'])
Z([3,'share'])
Z([[2,'!=='],[[6],[[7],[3,'displayPop']],[3,'key']],[1,'invitedOverTime']])
Z([[2,'==='],[[6],[[7],[3,'displayPop']],[3,'key']],[1,'accept']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_17=true;
var x=['./sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_17_1()
var fMG=_mz(z,'common-dialog',['bind:closeDialog',0,'show',1],[],e,s,gg)
var cNG=_n('view')
_rz(z,cNG,'class',2,e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',3,e,s,gg)
var oRG=_v()
_(oPG,oRG)
var lSG=function(tUG,aTG,eVG,gg){
var oXG=_v()
_(eVG,oXG)
if(_oz(z,8,tUG,aTG,gg)){oXG.wxVkey=1
}
oXG.wxXCkey=1
return eVG
}
oRG.wxXCkey=2
_2z(z,6,lSG,e,s,gg,oRG,'item','index','index')
var cQG=_v()
_(oPG,cQG)
if(_oz(z,9,e,s,gg)){cQG.wxVkey=1
}
cQG.wxXCkey=1
_(cNG,oPG)
var xYG=_mz(z,'button',['bind:tap',10,'class',1,'data-type',2,'openType',3],[],e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,14,e,s,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
_(cNG,xYG)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,15,e,s,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
_(fMG,cNG)
_(r,fMG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.wxml'] = [$gwx5_XC_17, './sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.wxml'] = $gwx5_XC_17( './sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.js";define("sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../view_click.js")),t=e(require("../../../../utils/mix.js")),r={properties:{isShowInviteOverTimeDialog:{type:Boolean,value:!1},displayPop:{type:Object,value:{}}},data:{},methods:{onClickInviteDialogGoDetail:function(){this.triggerEvent("onClickInviteDialogGoDetail")},closeShowMsgDialog:function(e){var i=e.currentTarget.dataset.type;this.triggerEvent("onClickInviteDialogClose",i)}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(r,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.js'});require("sub-activity-inner/new-user-coupon/components/invite-over-time-dialog/index.js");$gwx5_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_18 || [];
function gz$gwx5_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'no-poi-goods-wrap '],[[7],[3,'type']]])
Z([[7],[3,'mainTitle']])
Z([[7],[3,'subTitle']])
Z([[7],[3,'buttonText']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_18=true;
var x=['./sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_18_1()
var c2G=_n('view')
_rz(z,c2G,'class',0,e,s,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,1,e,s,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,2,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(c2G,c5G)
if(_oz(z,3,e,s,gg)){c5G.wxVkey=1
}
h3G.wxXCkey=1
o4G.wxXCkey=1
c5G.wxXCkey=1
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.wxml'] = [$gwx5_XC_18, './sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.wxml'] = $gwx5_XC_18( './sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.js";define("sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{type:{type:String,value:"empty"},mainTitle:{type:String,value:""},subTitle:{type:String,value:""},buttonText:{type:String,value:""}},data:{},ready:function(){},methods:{btnClick:function(){this.triggerEvent("btnClick")}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.js'});require("sub-activity-inner/new-user-coupon/components/no-poi-goods-card/index.js");$gwx5_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_19 || [];
function gz$gwx5_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isIpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_19=true;
var x=['./sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml','../../../../pages/base-component/alert.wxml','../../../../pages/base-component/confirm.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_19_1()
var l7G=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
_ic(x[3],e_,x[0],e,s,r,gg);
var a8G=_v()
_(r,a8G)
if(_oz(z,0,e,s,gg)){a8G.wxVkey=1
}
a8G.wxXCkey=1
l7G.pop()
l7G.pop()
l7G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1],x[2],x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'] = [$gwx5_XC_19, './sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'] = $gwx5_XC_19( './sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/qrcode-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/qrcode-module/index.js";define("sub-activity-inner/new-user-coupon/components/qrcode-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../view_click.js")),i=e(require("../../../../utils/mix.js")),a=require("../../../../utils/text-constant.js"),s=require("../../../../utils/ipx.js"),n=require("../../../../pages/component_base.js"),o={properties:{qrcodeUrl:{type:String,value:""},Lxparams:{type:Object,value:{}}},behaviors:[n],data:{isIpx:s()},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},draw:function(){var e=this,t=wx.createCanvasContext("inviteQrcode",this),i=[{url:"https://p0.meituan.net/travelcube/4f0129378d1c41878fc883879e7ff93f251657.png@750w_80q",dWidth:280,dHeight:380,dx:0,dy:0},{url:this.data.qrcodeUrl,dWidth:130,dHeight:130,dx:75,dy:163.5}],a=[];i.forEach((function(t){var i=t.url;a.push(e.downLoadImage(i))}));try{Promise.all(a).then((function(a){t.clearRect(0,0,280,380);for(var s=0;s<i.length;s++){var n=i[s],o=n.dx,c=void 0===o?0:o,r=n.dy,u=void 0===r?0:r,d=n.dWidth,l=n.dHeight;t.drawImage(a[s],c,u,d,l)}t.draw(!0,(function(){e.canvasToTempFilePath()}))}))}catch(e){this.toast({message:"图片保存失败，请稍后重试！"})}},downLoadImage:function(e){return new Promise((function(t,i){wx.downloadFile({url:e,success:function(e){t(e.tempFilePath)},fail:function(e){i(e)}})}))},canvasToTempFilePath:function(){var e=this;wx.canvasToTempFilePath({canvasId:"inviteQrcode",success:function(t){e.saveImage(t.tempFilePath)},fail:function(){e.toast({message:"图片保存失败，请稍后重试！"})}},this)},saveImage:function(e){var t=this;wx.authorize({_mt:{sceneToken:"dj-1ed07545a430ed5c"},scope:"scope.writePhotosAlbum",success:function(){wx.hideLoading(),t.saveImageToPhotos(e)},fail:function(i){if(wx.hideLoading(),i.errMsg&&-1!==i.errMsg.indexOf("auth")){var s=wx.openSetting;s?t.confirm({message:"为了保存图片分享到朋友圈闪购需要您的相册权限",textOK:"去开启",ok:function(){s({success:function(i){i.authSetting["scope.writePhotosAlbum"]&&t.saveImageToPhotos(e)}})},cancel:function(){t.alert({message:a.NO_ALBUM_PERMISSION})}}):t.alert({message:a.NO_ALBUM_PERMISSION})}}})},saveImageToPhotos:function(e){var t=this;wx.saveImageToPhotosAlbum({_mt:{sceneToken:"dj-1ed07545a430ed5c"},filePath:e,success:function(){t.toast({message:"图片已保存到本地相册"})},fail:function(){t.toast({message:"图片保存失败，请稍后重试"})}})},onSaveImage:function(){var e=this;this._lxViewClick("click","b_waimai_c71itfpf_mc"),this.onSaving||(wx.showLoading({title:"加载中"}),this.draw()),this.onSaving=!0,setTimeout((function(){e.onSaving=!1,wx.hideLoading()}),3e3)}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(o,t.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/qrcode-module/index.js'});require("sub-activity-inner/new-user-coupon/components/qrcode-module/index.js");$gwx5_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_20 || [];
function gz$gwx5_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRuleDialog'])
Z([[7],[3,'ruleShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_20=true;
var x=['./sub-activity-inner/new-user-coupon/components/rule-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_20_1()
var e0G=_mz(z,'common-dialog',['bind:closeDialog',0,'show',1],[],e,s,gg)
_(r,e0G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/rule-dialog/index.wxml'] = [$gwx5_XC_20, './sub-activity-inner/new-user-coupon/components/rule-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/rule-dialog/index.wxml'] = $gwx5_XC_20( './sub-activity-inner/new-user-coupon/components/rule-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/rule-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/rule-dialog/index.js";define("sub-activity-inner/new-user-coupon/components/rule-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../view_click.js")),t=e(require("../../../../utils/mix.js")),a={properties:{ruleType:{type:String,value:""},baseInfo:{type:Object,value:{}},Lxparams:{type:Object,value:{}},invalidType:{type:String,value:""}},data:{ruleShow:!1},ready:function(){var e=this.properties.invalidType;this._lxViewClick("view","b_waimai_fsxp6vfj_mv",{location_access:"noAddr"===e?0:1,login_success:"noLogin"===e?0:1,activity_code:"noAct"===e?0:1})},methods:{openRuleDialog:function(){this._lxViewClick("click","b_waimai_fsxp6vfj_mc"),this.setData({ruleShow:!0})},closeRuleDialog:function(){this.setData({ruleShow:!1})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(a,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/rule-dialog/index.js'});require("sub-activity-inner/new-user-coupon/components/rule-dialog/index.js");$gwx5_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_21 || [];
function gz$gwx5_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-goods-poi-wrap'])
Z([a,[[12],[[7],[3,'getStyle']],[[5],[[7],[3,'listMinHeight']]]],[3,'; background: linear-gradient(to bottom, transparent 106rpx, '],[[6],[[7],[3,'activityInfo']],[3,'backGroundColor']],[3,' 106rpx);']])
Z([[7],[3,'tabFixed']])
Z([3,'sticky'])
Z([[7],[3,'navbarHeight']])
Z([3,'share-goods-poi-top-wrap'])
Z(z[5])
Z([a,[3,'background-color:'],[[2,'?:'],[[7],[3,'tabFixed']],[[6],[[7],[3,'activityInfo']],[3,'backGroundColor']],[1,'']]])
Z([3,'share-goods-tab'])
Z([3,'share-goods-first-tab-wrap'])
Z([3,'b_waimai_5b6iurfd_mv'])
Z([3,'lxFirstTabView'])
Z([3,'goods'])
Z([1,true])
Z(z[10])
Z(z[11])
Z([3,'store'])
Z(z[13])
Z([3,'b_waimai_niqno0rn_mv'])
Z([3,'tab-content-wrap'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tabActive']],[1,'goods']],[[6],[[7],[3,'goodsData']],[3,'tabMod']]],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'goodsData']],[3,'tabMod']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'goodsData']],[3,'tabMod']],[1,0]],[3,'tabId']],[1,1999]]]])
Z([3,'lxTab'])
Z([3,'setNavBarHeight'])
Z([3,'switchTab'])
Z([3,'tabHeightChange'])
Z([[7],[3,'currentGoodsIndex']])
Z([[7],[3,'currentSecondGoodsIndex']])
Z([[6],[[7],[3,'goodsData']],[3,'tabMod']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tabActive']],[1,'store']],[[6],[[7],[3,'poiModuleData']],[3,'tabMod']]],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'poiModuleData']],[3,'tabMod']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'poiModuleData']],[3,'tabMod']],[1,0]],[3,'tabId']],[1,1999]]]])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[7],[3,'currentPoiIndex']])
Z([[7],[3,'currentSecondPoiIndex']])
Z([[6],[[7],[3,'poiModuleData']],[3,'tabMod']])
Z([3,'goods-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'goodsData']],[3,'list']],[[6],[[6],[[7],[3,'goodsData']],[3,'list']],[3,'length']]])
Z([3,'b_waimai_d6pk2s5e_mv'])
Z([3,'lxGoodsListView'])
Z(z[13])
Z([[6],[[7],[3,'goodsData']],[3,'random']])
Z([[6],[[7],[3,'goodsData']],[3,'list']])
Z([3,'index'])
Z([[2,'<='],[[7],[3,'index']],[1,49]])
Z([3,'b_waimai_jfqughp2_mv'])
Z([3,'lxGoodsView'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[13])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'spu_id']]])
Z([3,'onClickProduct'])
Z([3,'goods-container'])
Z(z[47])
Z(z[48])
Z([1,160])
Z([1,'border-radius: 16rpx; margin-right: 24rpx; overflow: hidden;'])
Z([3,'aspectFit'])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'product_pic']])
Z(z[55])
Z([3,'goods-content'])
Z([3,'good-info-wrap'])
Z([1,26])
Z([1,'border-radius: 1rpx; margin-right: 8rpx; overflow: hidden;'])
Z(z[57])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'poi_pic']])
Z(z[62])
Z([3,'price-wrap'])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'price_tips']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'priceList']],[1,1]])
Z(z[69])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'price_suffix']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'cnt']],[1,1]])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'origin_price']])
Z([[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'preferential_label']])
Z([[9],[[9],[[9],[[9],[[8],'amount',[[7],[3,'amount']]],[[8],'type',[1,'goods']]],[[8],'itemInfo',[[7],[3,'item']]]],[[8],'index',[[7],[3,'index']]]],[[8],'high_commission_label',[[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'high_commission_label']]]])
Z([3,'shareGoodsBtn'])
Z([[9],[[9],[[9],[[9],[[8],'isEnd',[[6],[[7],[3,'goodsData']],[3,'isEnd']]],[[8],'isError',[[6],[[7],[3,'goodsData']],[3,'isError']]]],[[8],'poi',[[6],[[7],[3,'goodsData']],[3,'poi']]]],[[8],'type',[1,'goods']]],[[8],'isLoading',[[6],[[7],[3,'goodsData']],[3,'isLoading']]]])
Z([3,'load-more'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'goodsData']],[3,'list']]],[[2,'!'],[[6],[[6],[[7],[3,'goodsData']],[3,'list']],[3,'length']]]])
Z([[6],[[7],[3,'goodsData']],[3,'isLoading']])
Z([[6],[[7],[3,'goodsData']],[3,'isError']])
Z(z[38])
Z(z[39])
Z(z[13])
Z(z[41])
Z([[2,'==='],[[6],[[7],[3,'goodsData']],[3,'errorType']],[1,'noAddr']])
Z([3,'changeLoc'])
Z([3,'no-authorization'])
Z(z[88])
Z(z[13])
Z([[4],[[5],[[5],[1,'为给您推荐附近优惠活动']],[1,'请开启位置授权']]])
Z(z[13])
Z([3,'去开启'])
Z([3,'onReload'])
Z([3,'重新加载'])
Z([3,'网络走丢了'])
Z([3,'error'])
Z([[6],[[7],[3,'goodsData']],[3,'isEmpty']])
Z(z[38])
Z(z[39])
Z(z[13])
Z(z[41])
Z([3,'goShop'])
Z([[6],[[6],[[7],[3,'goodsData']],[3,'noPoiObj']],[3,'buttonText']])
Z([[6],[[6],[[7],[3,'goodsData']],[3,'noPoiObj']],[3,'mainTitle']])
Z([[6],[[6],[[7],[3,'goodsData']],[3,'noPoiObj']],[3,'subTitle']])
Z([[2,'?:'],[[2,'!=='],[[7],[3,'tabActive']],[1,'store']],[1,'display:none'],[1,'']])
Z([[2,'!'],[[6],[[6],[[7],[3,'poiModuleData']],[3,'list']],[3,'length']]])
Z([[6],[[7],[3,'poiModuleData']],[3,'isLoading']])
Z([[6],[[7],[3,'poiModuleData']],[3,'isError']])
Z([[2,'==='],[[6],[[7],[3,'poiModuleData']],[3,'errorType']],[1,'noAddr']])
Z(z[87])
Z(z[88])
Z(z[88])
Z(z[13])
Z(z[91])
Z(z[13])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[96])
Z(z[97])
Z([[6],[[7],[3,'poiModuleData']],[3,'isEmpty']])
Z([3,'b_waimai_vfvbta9o_mv'])
Z([[7],[3,'noDataLxParams']])
Z([1,false])
Z([[6],[[7],[3,'poiModuleData']],[3,'random']])
Z([3,'没有找到附近活动商家'])
Z([3,'换个地址看看'])
Z([3,'empty'])
Z([3,'poi-list-wrap'])
Z(z[124])
Z([[7],[3,'hasDataLxParams']])
Z(z[126])
Z(z[127])
Z([[6],[[7],[3,'poiModuleData']],[3,'list']])
Z(z[43])
Z(z[44])
Z([3,'b_waimai_rue7osk8_mv'])
Z([3,'lxPoiView'])
Z(z[47])
Z([[6],[[7],[3,'item']],[3,'poiInfo']])
Z(z[13])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'poi_id_str']]])
Z([3,'onPoiClick'])
Z([3,'poi-container'])
Z(z[47])
Z([1,120])
Z([1,'margin-right: 8rpx; border: 1px solid #E7E7E7; border-radius: 15rpx; box-sizing: border-box; overflow: hidden;'])
Z(z[57])
Z([[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'pic_url']])
Z(z[148])
Z([3,'poi-content'])
Z([3,'poi-info-wrap'])
Z([[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'delivery_price_tip']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'delivery_price_tip']],[3,'origin_shipping_fee_tip']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'label']],[3,'length']])
Z([3,'b_waimai_azxplmld_mv'])
Z([3,'lxPoiBtnView'])
Z([3,'btn-box'])
Z(z[47])
Z(z[142])
Z(z[13])
Z(z[144])
Z([[9],[[9],[[9],[[9],[[8],'amount',[[7],[3,'amount']]],[[8],'type',[1,'poi']]],[[8],'itemInfo',[[7],[3,'item']]]],[[8],'index',[[7],[3,'index']]]],[[8],'high_commission_label',[[6],[[6],[[7],[3,'item']],[3,'poiInfo']],[3,'high_commission_label']]]])
Z(z[76])
Z([[9],[[9],[[9],[[9],[[8],'isEnd',[[6],[[7],[3,'poiModuleData']],[3,'isEnd']]],[[8],'isError',[[6],[[7],[3,'poiModuleData']],[3,'isError']]]],[[8],'poi',[[6],[[7],[3,'poiModuleData']],[3,'poi']]]],[[8],'type',[1,'poi']]],[[8],'isLoading',[[6],[[7],[3,'poiModuleData']],[3,'isLoading']]]])
Z(z[78])
Z(z[76])
Z([3,'onClickShareBtn'])
Z([3,'share-goods-btn'])
Z(z[47])
Z([[7],[3,'itemInfo']])
Z([[7],[3,'type']])
Z([[7],[3,'high_commission_label']])
Z(z[78])
Z(z[78])
Z([[7],[3,'isEnd']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'goods']],[[7],[3,'poi']]],[[6],[[7],[3,'poi']],[3,'poi_id_str']]])
Z([3,'onGoShop'])
Z([3,'end-enter-poi'])
Z([3,'b_waimai_64mpucpy_mc'])
Z([3,'b_waimai_64mpucpy_mv'])
Z([[7],[3,'Lxparams']])
Z(z[126])
Z([3,'end-enter-poi-tips'])
Z([[7],[3,'isError']])
Z([[9],[[8],'text',[1,'加载失败请点击重试']],[[8],'type',[[7],[3,'type']]]])
Z([3,'load-more-text'])
Z([[7],[3,'isLoading']])
Z(z[189])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_21=true;
var x=['./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml'];d_[x[0]]={}
d_[x[0]]["shareGoodsBtn"]=function(e,s,r,gg){
var z=gz$gwx5_XC_21_1()
var b=x[0]+':shareGoodsBtn'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catch:tap',170,'class',1,'data-index',2,'data-item',3,'data-type',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,175,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["load-more"]=function(e,s,r,gg){
var z=gz$gwx5_XC_21_1()
var b=x[0]+':load-more'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',177,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,178,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,179,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['bindtap',180,'class',1,'data-bid',2],[],e,s,gg)
var cF=_mz(z,'lx-event',['bid',183,'lab',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
_(fE,cF)
_(oD,fE)
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
oD.wxXCkey=3
}
else if(_oz(z,187,e,s,gg)){xC.wxVkey=2
var hG=_v()
_(xC,hG)
var oH=_oz(z,189,e,s,gg)
var cI=_gd(x[0],oH,e_,d_)
if(cI){
var oJ=_1z(z,188,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[0],1,10484)
}
else if(_oz(z,190,e,s,gg)){xC.wxVkey=3
}
else{xC.wxVkey=4
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["load-more-text"]=function(e,s,r,gg){
var z=gz$gwx5_XC_21_1()
var b=x[0]+':load-more-text'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml"],"",1)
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
var z=gz$gwx5_XC_21_1()
var oBH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xCH=_mz(z,'wm-sticky',['forceTrigger',-1,'forceDock',2,'id',1,'top',2],[],e,s,gg)
var oDH=_mz(z,'view',['class',5,'id',1,'style',2],[],e,s,gg)
var fEH=_n('view')
_rz(z,fEH,'class',8,e,s,gg)
var cFH=_n('view')
_rz(z,cFH,'class',9,e,s,gg)
var hGH=_mz(z,'lx-event',['bid',10,'bind:moduleOnShow',1,'data-tabname',2,'needTrigger',3],[],e,s,gg)
_(cFH,hGH)
var oHH=_mz(z,'lx-event',['bid',14,'bind:moduleOnShow',1,'data-tabname',2,'needTrigger',3],[],e,s,gg)
_(cFH,oHH)
_(fEH,cFH)
var cIH=_n('lx-event')
_rz(z,cIH,'bid',18,e,s,gg)
_(fEH,cIH)
_(oDH,fEH)
var oJH=_n('view')
_rz(z,oJH,'class',19,e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,20,e,s,gg)){lKH.wxVkey=1
var tMH=_mz(z,'tabs',['bind:lxEvent',21,'bind:setNavBarHeight',1,'bind:switchTab',2,'bind:tabHeightChange',3,'currentIndex',4,'currentSecondIndex',5,'tabList',6],[],e,s,gg)
_(lKH,tMH)
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,28,e,s,gg)){aLH.wxVkey=1
var eNH=_mz(z,'tabs',['bind:lxEvent',29,'bind:setNavBarHeight',1,'bind:switchTab',2,'bind:tabHeightChange',3,'currentIndex',4,'currentSecondIndex',5,'tabList',6],[],e,s,gg)
_(aLH,eNH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
_(oDH,oJH)
_(xCH,oDH)
_(oBH,xCH)
var bOH=_n('view')
var oPH=_n('view')
_rz(z,oPH,'class',36,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,37,e,s,gg)){xQH.wxVkey=1
var oRH=_mz(z,'lx-event',['bid',38,'bind:moduleOnShow',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
var fSH=_v()
_(oRH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_v()
_(cWH,lYH)
if(_oz(z,44,oVH,hUH,gg)){lYH.wxVkey=1
var aZH=_mz(z,'lx-event',['bid',45,'bind:moduleOnShow',1,'data-index',2,'data-item',3,'needTrigger',4,'uniqueKey',5],[],oVH,hUH,gg)
var t1H=_mz(z,'view',['catch:tap',51,'class',1,'data-index',2,'data-product',3],[],oVH,hUH,gg)
var e2H=_mz(z,'lazyload-image',['height',55,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],oVH,hUH,gg)
_(t1H,e2H)
var b3H=_n('view')
_rz(z,b3H,'class',60,oVH,hUH,gg)
var o4H=_n('view')
_rz(z,o4H,'class',61,oVH,hUH,gg)
var x5H=_mz(z,'lazyload-image',['height',62,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],oVH,hUH,gg)
_(o4H,x5H)
var o6H=_n('view')
_rz(z,o6H,'class',67,oVH,hUH,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,68,oVH,hUH,gg)){f7H.wxVkey=1
}
var c8H=_v()
_(o6H,c8H)
if(_oz(z,69,oVH,hUH,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(o6H,h9H)
if(_oz(z,70,oVH,hUH,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(o6H,o0H)
if(_oz(z,71,oVH,hUH,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(o6H,cAI)
if(_oz(z,72,oVH,hUH,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o6H,oBI)
if(_oz(z,73,oVH,hUH,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(o6H,lCI)
if(_oz(z,74,oVH,hUH,gg)){lCI.wxVkey=1
}
f7H.wxXCkey=1
c8H.wxXCkey=1
h9H.wxXCkey=1
o0H.wxXCkey=1
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
_(o4H,o6H)
_(b3H,o4H)
var aDI=_v()
_(b3H,aDI)
var tEI=_oz(z,76,oVH,hUH,gg)
var eFI=_gd(x[0],tEI,e_,d_)
if(eFI){
var bGI=_1z(z,75,oVH,hUH,gg) || {}
var cur_globalf=gg.f
aDI.wxXCkey=3
eFI(bGI,bGI,aDI,gg)
gg.f=cur_globalf
}
else _w(tEI,x[0],1,4640)
_(t1H,b3H)
_(aZH,t1H)
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
return cWH
}
fSH.wxXCkey=4
_2z(z,42,cTH,e,s,gg,fSH,'item','index','index')
_(xQH,oRH)
var oHI=_v()
_(xQH,oHI)
var xII=_oz(z,78,e,s,gg)
var oJI=_gd(x[0],xII,e_,d_)
if(oJI){
var fKI=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
oHI.wxXCkey=3
oJI(fKI,fKI,oHI,gg)
gg.f=cur_globalf
}
else _w(xII,x[0],1,4828)
}
else if(_oz(z,79,e,s,gg)){xQH.wxVkey=2
var cLI=_v()
_(xQH,cLI)
if(_oz(z,80,e,s,gg)){cLI.wxVkey=1
var hMI=_n('new-loading')
_(cLI,hMI)
}
else if(_oz(z,81,e,s,gg)){cLI.wxVkey=2
var oNI=_mz(z,'lx-event',['bid',82,'bind:moduleOnShow',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,86,e,s,gg)){cOI.wxVkey=1
var oPI=_mz(z,'error',['bind:tabErrorBase',87,'btnStyle',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(cOI,oPI)
}
else{cOI.wxVkey=2
var lQI=_mz(z,'no-poi-goods-card',['bind:btnClick',94,'buttonText',1,'mainTitle',2,'type',3],[],e,s,gg)
_(cOI,lQI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
cOI.wxXCkey=3
_(cLI,oNI)
}
else if(_oz(z,98,e,s,gg)){cLI.wxVkey=3
var aRI=_mz(z,'lx-event',['bid',99,'bind:moduleOnShow',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
var tSI=_mz(z,'no-poi-goods-card',['bind:btnClick',103,'buttonText',1,'mainTitle',2,'subTitle',3],[],e,s,gg)
_(aRI,tSI)
_(cLI,aRI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
cLI.wxXCkey=3
}
xQH.wxXCkey=1
xQH.wxXCkey=3
xQH.wxXCkey=3
_(bOH,oPH)
var eTI=_n('view')
_rz(z,eTI,'style',107,e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,108,e,s,gg)){bUI.wxVkey=1
var oVI=_v()
_(bUI,oVI)
if(_oz(z,109,e,s,gg)){oVI.wxVkey=1
var xWI=_n('new-loading')
_(oVI,xWI)
}
else if(_oz(z,110,e,s,gg)){oVI.wxVkey=2
var oXI=_v()
_(oVI,oXI)
if(_oz(z,111,e,s,gg)){oXI.wxVkey=1
var fYI=_mz(z,'error',['bind:tabErrorBase',112,'btnStyle',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(oXI,fYI)
}
else{oXI.wxVkey=2
var cZI=_mz(z,'no-poi-goods-card',['bind:btnClick',119,'buttonText',1,'mainTitle',2,'type',3],[],e,s,gg)
_(oXI,cZI)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
oXI.wxXCkey=3
}
else if(_oz(z,123,e,s,gg)){oVI.wxVkey=3
var h1I=_mz(z,'lx-event',['bid',124,'lab',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
var o2I=_mz(z,'no-poi-goods-card',['mainTitle',128,'subTitle',1,'type',2],[],e,s,gg)
_(h1I,o2I)
_(oVI,h1I)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
oVI.wxXCkey=3
oVI.wxXCkey=3
}
else{bUI.wxVkey=2
var c3I=_n('view')
_rz(z,c3I,'class',131,e,s,gg)
var o4I=_mz(z,'lx-event',['bid',132,'lab',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
var l5I=_v()
_(o4I,l5I)
var a6I=function(e8I,t7I,b9I,gg){
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,138,e8I,t7I,gg)){xAJ.wxVkey=1
var oBJ=_mz(z,'lx-event',['bid',139,'bind:moduleOnShow',1,'data-index',2,'data-item',3,'needTrigger',4,'uniqueKey',5],[],e8I,t7I,gg)
var fCJ=_mz(z,'view',['bindtap',145,'class',1,'data-index',2],[],e8I,t7I,gg)
var cDJ=_mz(z,'lazyload-image',['height',148,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e8I,t7I,gg)
_(fCJ,cDJ)
var hEJ=_n('view')
_rz(z,hEJ,'class',153,e8I,t7I,gg)
var oFJ=_n('view')
_rz(z,oFJ,'class',154,e8I,t7I,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,155,e8I,t7I,gg)){cGJ.wxVkey=1
var lIJ=_v()
_(cGJ,lIJ)
if(_oz(z,156,e8I,t7I,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,157,e8I,t7I,gg)){oHJ.wxVkey=1
}
cGJ.wxXCkey=1
oHJ.wxXCkey=1
_(hEJ,oFJ)
var aJJ=_mz(z,'lx-event',['bid',158,'bind:moduleOnShow',1,'class',2,'data-index',3,'data-item',4,'needTrigger',5,'uniqueKey',6],[],e8I,t7I,gg)
var tKJ=_v()
_(aJJ,tKJ)
var eLJ=_oz(z,166,e8I,t7I,gg)
var bMJ=_gd(x[0],eLJ,e_,d_)
if(bMJ){
var oNJ=_1z(z,165,e8I,t7I,gg) || {}
var cur_globalf=gg.f
tKJ.wxXCkey=3
bMJ(oNJ,oNJ,tKJ,gg)
gg.f=cur_globalf
}
else _w(eLJ,x[0],1,8976)
_(hEJ,aJJ)
_(fCJ,hEJ)
_(oBJ,fCJ)
_(xAJ,oBJ)
}
xAJ.wxXCkey=1
xAJ.wxXCkey=3
return b9I
}
l5I.wxXCkey=4
_2z(z,136,a6I,e,s,gg,l5I,'item','index','index')
_(c3I,o4I)
var xOJ=_v()
_(c3I,xOJ)
var oPJ=_oz(z,168,e,s,gg)
var fQJ=_gd(x[0],oPJ,e_,d_)
if(fQJ){
var cRJ=_1z(z,167,e,s,gg) || {}
var cur_globalf=gg.f
xOJ.wxXCkey=3
fQJ(cRJ,cRJ,xOJ,gg)
gg.f=cur_globalf
}
else _w(oPJ,x[0],1,9186)
_(bUI,c3I)
}
bUI.wxXCkey=1
bUI.wxXCkey=3
bUI.wxXCkey=3
_(bOH,eTI)
_(oBH,bOH)
var hSJ=_n('view')
_(oBH,hSJ)
_(r,oBH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml'] = [$gwx5_XC_21, './sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml'] = $gwx5_XC_21( './sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.js";define("sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../view_click.js")),a=require("../../../../utils/nav.js"),o=t(require("../../../../utils/mix.js")),s=t(require("../../../../utils/throttle.js")),n=t(require("../../../../utils/business/errorInfoReport.js")),r=t(require("../../../../utils/rpxTranslate.js")),d={properties:{activityInfo:{type:Object,value:{}},goodsData:{type:Object,value:{},observer:function(t,e){t&&t.tabMod!==e.tabMod&&this.setNavBarHeight()}},amount:{type:String,value:""},screenHeight:{type:Number,value:0},navbarHeight:{type:Number,value:0,observer:function(t,e){var i=this;t!==e&&wx.nextTick((function(){i.getTabTop();var e=i.data.screenHeight-t-(0,r.default)(110,"px");"number"==typeof e&&i.setData({listMinHeight:e})}))}},tabFixed:{type:Boolean,value:!1},locName:{type:String,value:""},packUpGoodsModule:{type:Boolean,value:!1},Lxparams:{type:Object,value:{}},currentGoodsIndex:{type:Number,value:0,observer:function(t,e){t!==e&&this.setNavBarHeight()}},currentPoiIndex:{type:Number,value:0},currentSecondPoiIndex:{type:Number,value:0},currentSecondGoodsIndex:{type:Number,value:0},tabActive:{type:String,value:"goods",observer:function(t,e){t!==e&&this.setNavBarHeight()}},poiModuleData:{type:Object,value:{}}},data:{showSharePanel:!1,shareProduct:{},listMinHeight:"",noDataLxParams:{supply_status:0},hasDataLxParams:{supply_status:1}},created:function(){var t=this;this.onClickShareBtn=(0,s.default)((function(e){var i=e.currentTarget.dataset||{},a=i.item,o=i.index;"goods"===i.type?t.onClickShareProduct(a,o):t.onClickSharePoi(a,o)}),500)},ready:function(){},methods:{tabHeightChange:function(){this.setNavBarHeight()},changeLoc:(0,s.default)((function(){this._lxViewClick("click","b_waimai_niqno0rn_mc",{module_type:"position"}),this.triggerEvent("changeLoc",{type:"goods_card"})}),500),lxFirstTabView:function(t){var e=t.target.dataset.tabname;this._lxViewClick("view","b_waimai_5b6iurfd_mv",{tab_name:e})},changePoi:(0,s.default)((function(){this._lxViewClick("click","b_waimai_niqno0rn_mc",{module_type:"poi"}),this.triggerEvent("changePoi")}),500),setNavBarHeight:function(){var t=this;this.StickyComponent=this.selectComponent("#sticky"),this.StickyComponent&&"function"==typeof this.StickyComponent.setNewbarHeight&&wx.nextTick((function(){t.StickyComponent.setNewbarHeight()}))},getTabTop:function(){var t=this;if(!this.data.tabFixed){var e=this.createSelectorQuery();e.select(".share-goods-poi-top-wrap").boundingClientRect(),e.selectViewport().scrollOffset(),e.exec((function(e){if(e&&e.length>1&&e[0]){var i=e[0].top+e[1].scrollTop-t.data.navbarHeight;t.triggerEvent("setTabTop",i),t.setNavBarHeight()}}))}},switchTab:function(t){var i=t.detail,a=this.data.tabActive;this.triggerEvent("switchTab",e(e({},i),{},{tabActive:a}))},lxTab:function(t){var e=t.detail,i=e.type,a=e.index,o=this.data||{},s=o.tabActive,n=o.goodsData,r=o.poiModuleData,d=("goods"===s?n.tabMod[a]:r.tabMod[a]).tabName;"view"===i?this._lxViewClick("view","b_waimai_sl8dgjki_mv",{tab_name:d,tab_type:s}):this._lxViewClick("click","b_waimai_sl8dgjki_mc",{tab_name:d,tab_type:s})},onReload:(0,s.default)((function(){"goods"===this.data.tabActive?this.triggerEvent("loadMoreGoods"):this.triggerEvent("onReload")}),500),lxGoodsListView:function(){var t="",e=(this.data.goodsData.poi||{}).poi_id_str;t=this.data.goodsData.list&&this.data.goodsData.list.length?2:e?0:1,this._lxViewClick("view","b_waimai_d6pk2s5e_mv",{poi_id:e,supply_status:t,filter_type:e?1:0})},lxGoodsView:function(t){var i=t.currentTarget.dataset,a=i.item,o=i.index,s=a||{},n=s.goodsInfo,r=s.shareInfo,d=n||{},c=d.poi_id,l=d.poi_id_str,u=d.spu_id,h=d.sku_id,_=d.cnt,p=d.high_commission_label?1:0,m=this.data.currentIndex,g=-999;try{g=this.data.goodsData.tabMod[m].tabName}catch(t){g=-999}this.goodsLx({item:e(e({},n),{},{goodType:r.share_type}),index:o,type:"view"}),this._lxViewClick("view","b_waimai_azxplmld_mv",{index:o,poi_id:l||c,spu_id:u,sku_id:h,item_cnt:"share_shenjiagoods"===r.share_type?_:"-999",tab_name:g,share_type:r.share_type,distribution_style:"iC",act_status:p})},goodsLx:function(t){var e=t.item,i=t.index,a=t.type,o=e||{},s=o.poi_id_str,n=o.spu_id,r=o.sku_id,d=o.cnt,c=o.st_id,l=o.price,u=o.goodType,h=o.high_commission_label?1:0,_=this.data.currentIndex,p=-999;try{p=this.data.goodsData.tabMod[_].tabName}catch(t){p=-999}var m="click"===a?"b_waimai_jfqughp2_mc":"b_waimai_jfqughp2_mv";this._lxViewClick(a,m,{index:i,poi_id:s,spu_id:n,sku_id:r,item_cnt:"share_shenjiagoods"===u?d:"-999",tab_name:p,st_id:c,actual_price:l,act_status:h})},onClickShareProduct:function(t,i){this.triggerEvent("handleShareCard",{type:"goods",cardInfo:e(e({},t.goodsInfo),{},{share_info:t.shareInfo,send_coupon:t.sendCoupon})});var a=t.goodsInfo,o=t.shareInfo,s=a||{},n=s.poi_id_str,r=s.poi_id,d=s.spu_id,c=s.sku_id,l=s.cnt,u=-999,h=s.high_commission_label?1:0,_=this.data.currentIndex;try{u=this.data.goodsData.tabMod[_].tabName}catch(t){u=-999}this._lxViewClick("click","b_waimai_azxplmld_mc",{index:i,poi_id:n||r,spu_id:d,sku_id:c,item_cnt:l,tab_name:u,share_type:o.share_type,act_status:h})},onClickProduct:(0,s.default)((function(t){var i=t.currentTarget.dataset||{},a=i.product,o=i.index;this.goodsLx({item:a.goodsInfo,index:o,type:"click"}),this.triggerEvent("handdleProductClick",{type:"goods",cardInfo:e(e({},a.goodsInfo),{},{share_info:a.shareInfo,send_coupon:a.sendCoupon})})}),500),goShop:(0,s.default)((function(){var t=this.data.goodsData.poi||{},e=t.scheme,i=t.poi_id_str;e&&(0,a.goByScheme)(e);var o="";o=this.data.goodsData.list&&this.data.goodsData.list.length?2:i?0:1,this._lxViewClick("click","b_waimai_jqu2py42_mc",{poi_id:i,supply_status:o,filter_type:i?1:0})}),500),onGoShop:(0,s.default)((function(){try{var t=this.data.goodsData.poi.scheme;t&&(0,a.goByScheme)(t),this._lxViewClick("click","b_waimai_64mpucpy_mc")}catch(t){var e=t instanceof Error?"".concat(t):t;n.default.reportErrorInfo("sg-on-go-shop-js-error",e)}}),500),onChangeFirstTab:(0,s.default)((function(t){var e=t.currentTarget.dataset.tabname;this._lxViewClick("click","b_waimai_5b6iurfd_mc",{tab_name:e}),this.triggerEvent("changeFirstTab",e)}),500),lxPoiView:function(t){var e=t.currentTarget.dataset,i=e.item,a=e.index;this.poiLx({item:i,index:a,type:"view",bid:"b_waimai_rue7osk8_mv"})},poiLx:function(t){var i=t.item,a=t.index,o=t.type,s=t.bid,n=t.otherParams,r=i||{},d=r.poi_id_str,c=r.high_commission_label?1:0;this._lxViewClick(o,s,e({poi_id:d||-999,sku_id:-999,spu_id:-999,index:a,act_status:c},n))},onPoiClick:(0,s.default)((function(t){var e=(t||{}).currentTarget,i=(void 0===e?{}:e).dataset,o=(void 0===i?{}:i).index,s=this.data.poiModuleData.list[o].poiInfo;this.poiLx({item:s,index:o,type:"click",bid:"b_waimai_rue7osk8_mc"}),s.scheme&&(0,a.goByScheme)(s.scheme)}),500),onClickSharePoi:function(t,i){this.triggerEvent("handleShareCard",{type:"poi",cardInfo:e(e({},t.poiInfo),{},{share_info:t.shareInfo})}),this.poiLx({item:t.poiInfo,index:i,type:"click",bid:"b_waimai_azxplmld_mc",otherParams:{share_type:"share_store"}})},lxPoiBtnView:function(t){var e=t.currentTarget.dataset,i=e.item,a=e.index;this.poiLx({item:i,index:a,type:"view",bid:"b_waimai_azxplmld_mv",otherParams:{share_type:"share_store"}})},onClickLoadMore:(0,s.default)((function(){this.triggerEvent("onClickLoadMore")}),300)}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,o.default)(d,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.js'});require("sub-activity-inner/new-user-coupon/components/share-goods-poi-list/index.js");$gwx5_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_22 || [];
function gz$gwx5_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isFromNew']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_22=true;
var x=['./sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_22_1()
var cUJ=_v()
_(r,cUJ)
if(_oz(z,0,e,s,gg)){cUJ.wxVkey=1
}
cUJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.wxml'] = [$gwx5_XC_22, './sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.wxml'] = $gwx5_XC_22( './sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.js";define("sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/objectSpread2"),t=e(require("../../../../utils/mix.js")),a=require("../../../../api/analytics.js").event,o=require("../../../../constants.js").isMMP,l={timer:"",properties:{isShowSupriseAnimation:{type:Boolean,value:!1},isShowSupriseOpenBtnAnimation:{type:Boolean,value:!1},couponInfo:{type:Object,value:{}},joinReturn:{type:Object,value:{}},joinResultText:{type:String,value:""},Lxparams:{type:Object,value:{}},isFromNew:{type:Boolean,value:!1}},data:{isMMP:o},attached:function(){},methods:{onClickCouponDialogUse:function(){a({event_type:"click",val_bid:"b_waimai_u6du2pdx_mc",val_lab:{custom:i({distribution_style:this.data.isClose?4:5},this.data.Lxparams)}}),this.triggerEvent("clickCouponDialogClose",{clickType:"go-use"})},onClickCouponDialogClose:function(){a({event_type:"click",val_bid:"b_waimai_nak4emjx_mc",val_lab:{custom:i({distribution_style:this.data.isClose?4:5},this.data.Lxparams)}}),this.triggerEvent("clickCouponDialogClose",{clickType:"close-btn"})},onClickShare:function(){this.triggerEvent("clickCouponDialogClose",{clickType:"share"})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(l));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.js'});require("sub-activity-inner/new-user-coupon/components/suprise-coupon-dialog/index.js");$gwx5_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_23 || [];
function gz$gwx5_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMask']])
Z([3,'onAnimationEnd'])
Z([a,[3,'wrapper '],[[6],[[7],[3,'firstVistorModule']],[3,'key']],[3,'-'],[[7],[3,'startAnimation']]])
Z([3,'task-content-wrap'])
Z([[6],[[7],[3,'taskModule']],[3,'tasks']])
Z([3,'index'])
Z([[7],[3,'taskModule']])
Z([3,'coupon-wrap'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'share']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'entrance']])
Z([[2,'&&'],[[7],[3,'firstVistorModule']],[[2,'!'],[[7],[3,'taskModule']]]])
Z([3,'first-enter-task-wrap'])
Z([[7],[3,'showRedPacket']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_23=true;
var x=['./sub-activity-inner/new-user-coupon/components/task-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_23_1()
var lWJ=_v()
_(r,lWJ)
if(_oz(z,0,e,s,gg)){lWJ.wxVkey=1
}
var aXJ=_mz(z,'view',['bind:animationend',1,'class',1],[],e,s,gg)
var tYJ=_n('view')
_rz(z,tYJ,'class',3,e,s,gg)
var b1J=_v()
_(tYJ,b1J)
var o2J=function(o4J,x3J,f5J,gg){
var h7J=_v()
_(f5J,h7J)
if(_oz(z,6,o4J,x3J,gg)){h7J.wxVkey=1
var o8J=_n('view')
_rz(z,o8J,'class',7,o4J,x3J,gg)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,8,o4J,x3J,gg)){c9J.wxVkey=1
}
var o0J=_v()
_(o8J,o0J)
if(_oz(z,9,o4J,x3J,gg)){o0J.wxVkey=1
}
c9J.wxXCkey=1
o0J.wxXCkey=1
_(h7J,o8J)
}
h7J.wxXCkey=1
return f5J
}
b1J.wxXCkey=2
_2z(z,4,o2J,e,s,gg,b1J,'item','index','index')
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,10,e,s,gg)){eZJ.wxVkey=1
var lAK=_n('view')
_rz(z,lAK,'class',11,e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,12,e,s,gg)){aBK.wxVkey=1
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,13,e,s,gg)){tCK.wxVkey=1
}
aBK.wxXCkey=1
tCK.wxXCkey=1
_(eZJ,lAK)
}
eZJ.wxXCkey=1
_(aXJ,tYJ)
_(r,aXJ)
lWJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/task-module/index.wxml'] = [$gwx5_XC_23, './sub-activity-inner/new-user-coupon/components/task-module/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/task-module/index.wxml'] = $gwx5_XC_23( './sub-activity-inner/new-user-coupon/components/task-module/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/task-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/task-module/index.js";define("sub-activity-inner/new-user-coupon/components/task-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/mix.js")),i=e(require("../../view_click.js")),s=e(require("../../../../utils/throttle.js")),a=require("../../js/processHighlightText.js"),r={behaviors:[],properties:{taskModule:{type:Object,value:null},firstVistorModule:{type:Object,value:null},showMask:{type:Boolean,value:!1},scrollNumberPosition:{type:Object,value:{}},startAnimation:{type:Boolean,value:!1},Lxparams:{type:Object,value:{}}},data:{redPacketStyle:"",showRedPacket:!1},lifetimes:{ready:function(){var e=this,t=this.properties||{},i=t.taskModule,s=t.showMask,r=t.firstVistorModule;if(i&&i.tasks&&i.tasks.length){var n=this.getTaskType(i.tasks);this._lxViewClick("view","b_waimai_l7m3wkf3_mv",{task_type:n})}if(r&&r.key){var o=r||{},l=o.subTitle,c=o.amount;if(this._lxViewClick("view","b_waimai_l7m3wkf3_mv",{task_type:"newer"}),this.setData({"firstVistorModule.subTitle":a(l),"firstVistorModule.amount":this.parseStringToNumber(c)}),s)var u=setTimeout((function(){e.onClickMask(),clearTimeout(u)}),3500)}}},methods:{getTaskType:function(e){switch(e.length){case 2:return"full";case 1:return"share"===e[0].key?"share":"kingkong";default:return"-999"}},onAnimationEnd:function(){this.triggerEvent("closeTaskModuleAnimation")},parseStringToNumber:function(e){return e?Number(e)/100:0},onClickMask:function(){this.setData({showMask:!1})},getRedPacketPosition:function(){var e=this;this.createSelectorQuery().select("#red-packet-icon").boundingClientRect((function(t){if(t){var i=t.top,s=t.left,a=e.data.scrollNumberPosition,r=a.top,n=a.left;e.setData({redPacketStyle:"--startX:".concat(s,"px;--startY:").concat(i,"px;--endX:").concat(n,"px;--endY:").concat(r,"px"),showRedPacket:!0})}})).exec()},onClickReceive:(0,s.default)((function(){this._lxViewClick("click","b_waimai_l7m3wkf3_mc",{task_type:"newer"}),this.triggerEvent("finishFirstVisitor"),this.setData({showMask:!1})}),500),onClickTask:(0,s.default)((function(e){var t=(e.currentTarget.dataset||{}).task_type;this._lxViewClick("click","b_waimai_l7m3wkf3_mc",{task_type:t}),"kingkong"===t&&this.triggerEvent("startKingKongTask")}),500)}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(r,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/task-module/index.js'});require("sub-activity-inner/new-user-coupon/components/task-module/index.js");$gwx5_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_24 || [];
function gz$gwx5_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z([3,'onGetLocationFail'])
Z([3,'onLacationComponentReady'])
Z([1,true])
Z([1,'https://p0.meituan.net/waimaiwxapp/1c58e66372c84f52d631091aafe70196777.png'])
Z([[7],[3,'addressName']])
Z([[7],[3,'locationInit']])
Z([3,'main,sub_meituan,sub_waimai'])
Z([3,'dj-f0523221169493bb'])
Z(z[4])
Z([3,'__fstBindCaptureTouchStart'])
Z([a,[3,'page-wraper fst-root '],[[2,'+'],[1,'page-bg-'],[[7],[3,'invalidType']]]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'activityInfo']],[3,'backGroundColor']]])
Z([[2,'||'],[[6],[[7],[3,'pageLoading']],[3,'show']],[[2,'&&'],[[2,'==='],[[7],[3,'invalidType']],[1,'noLogin']],[[2,'!'],[[7],[3,'baseInfoRequestReady']]]]])
Z([[8],'show',[1,true]])
Z([3,'page-loading'])
Z([3,'onNavbarHeightConfirm'])
Z([3,'landing-nav'])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[7],[3,'navVisible']],[[2,'+'],[1,'background:'],[[6],[[7],[3,'activityInfo']],[3,'backGroundColor']]],[1,'background:transparent']]])
Z([3,'true'])
Z([[7],[3,'title']])
Z([3,'middle'])
Z([3,'font-weight: 400;font-family: PingFangSC-Regular;font-size: 32rpx;'])
Z([a,[3,'pageGift '],[[2,'?:'],[[7],[3,'invalidAct']],[[7],[3,'invalidType']],[1,'']]])
Z([3,'page-content'])
Z([a,[3,'background-image: url(\x27'],[[6],[[7],[3,'activityInfo']],[3,'backGroundImage']],[3,'\x27);background-color: '],z[13][2]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']],[[7],[3,'navbarHeight']]])
Z([3,'daishu-container'])
Z([3,'daishu-wrap2  daishu-ani2'])
Z(z[4])
Z([3,'https://p0.meituan.net/mpe/c1193e95b068ac82b429644020eb0f6b192827.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'380rpx']]])
Z([3,'daishu-wrap1  daishu-ani1'])
Z(z[4])
Z([3,'https://p0.meituan.net/mpe/0ce5f760d5c4930508a17002eabd3b5c14648.png'])
Z(z[32])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']],[[6],[[7],[3,'activityInfo']],[3,'topBannerGif']]])
Z([[7],[3,'navbarHeight']])
Z([[2,'!'],[[7],[3,'invalidAct']]])
Z([[7],[3,'activityInfo']])
Z([[7],[3,'Lxparams']])
Z(z[40])
Z([[7],[3,'baseInfo']])
Z([3,'getScrollNumberPosition'])
Z([3,'onCountOver'])
Z([[6],[[7],[3,'activityInfo']],[3,'inviteShareInfo']])
Z(z[38])
Z([[7],[3,'navbarHeightrpx']])
Z([[7],[3,'packUpCouponModule']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'startStatus']],[1,0]],[[7],[3,'navbarHeight']]])
Z([a,[3,'guide-module-wrapper guide-module-wrapper-'],[[7],[3,'startAnimation']]])
Z([[7],[3,'guideModuleStyle']])
Z([[2,'&&'],[[7],[3,'firstVistorModule']],[[6],[[7],[3,'firstVistorModule']],[3,'key']]])
Z(z[41])
Z([3,'closeTaskModuleAnimation'])
Z([3,'finishFirstVisitor'])
Z([[7],[3,'firstVistorModule']])
Z([3,'task-module'])
Z([[7],[3,'scrollNumberPosition']])
Z([[7],[3,'showMask']])
Z(z[51][2])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'taskModule']],[[6],[[7],[3,'taskModule']],[3,'tasks']]],[[6],[[6],[[7],[3,'taskModule']],[3,'tasks']],[3,'length']]])
Z(z[41])
Z([3,'startKingKongTask'])
Z([[7],[3,'taskModule']])
Z(z[41])
Z(z[40])
Z([[6],[[7],[3,'activityInfo']],[3,'amount']])
Z([3,'changeFirstTab'])
Z([3,'changeLoc'])
Z([3,'changePoi'])
Z([3,'handdleProductClick'])
Z([3,'handleShareCard'])
Z([3,'requestGoodsList'])
Z([3,'onClickLoadMore'])
Z([3,'requestPoiList'])
Z([3,'setTabTop'])
Z([3,'switchTab'])
Z([[7],[3,'currentGoodsIndex']])
Z([[7],[3,'currentPoiIndex']])
Z([[7],[3,'currentSecondGoodsIndex']])
Z([[7],[3,'currentSecondPoiIndex']])
Z([[7],[3,'goodsData']])
Z([3,'share-goods-poi-list'])
Z(z[6])
Z(z[38])
Z([[7],[3,'packUpGoodsModule']])
Z([[7],[3,'poiModuleData']])
Z([[7],[3,'screenHeight']])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabFixed']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'activityInfo']],[3,'startStatus']],[1,0]],[[2,'!=='],[[6],[[7],[3,'activityInfo']],[3,'startStatus']],[1,1]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']])
Z([[2,'==='],[[7],[3,'invalidType']],[1,'noAddr']])
Z(z[70])
Z([3,'no-authorization'])
Z(z[96])
Z(z[4])
Z([[4],[[5],[[5],[1,'为给您推荐附近优惠活动']],[1,'请开启位置授权']]])
Z(z[4])
Z([3,'去开启'])
Z([[2,'==='],[[7],[3,'invalidType']],[1,'noLogin']])
Z([3,'no-addr-view'])
Z([[2,'&&'],[[7],[3,'baseInfo']],[[6],[[7],[3,'baseInfo']],[3,'noLogin']]])
Z([3,'onLogin'])
Z([3,'no-login'])
Z(z[106])
Z(z[4])
Z([3,'登录即可查看附近可参与活动'])
Z(z[4])
Z([3,'立即登录'])
Z([[2,'||'],[[7],[3,'errorMsg']],[1,'城市无活动']])
Z([[2,'&&'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'activityInfo']],[3,'startStatus']],[1,1]],[[2,'==='],[[7],[3,'invalidType']],[1,'noAddr']]],[[6],[[7],[3,'baseInfo']],[3,'ruleText']]])
Z(z[41])
Z(z[43])
Z([[7],[3,'invalidType']])
Z([[2,'||'],[[2,'==='],[[7],[3,'invalidType']],[1,'noAddr']],[1,'rules2']])
Z([[7],[3,'isShowSupriseCouponDialog']])
Z(z[41])
Z([3,'onClickCouponDialogClose'])
Z([3,'onClickCouponDialogUse'])
Z([[6],[[7],[3,'activityInfo']],[3,'displayPop']])
Z([[7],[3,'isFromNew']])
Z([[7],[3,'isShowSupriseAnimation']])
Z([[7],[3,'isShowSupriseOpenBtnAnimation']])
Z([[6],[[7],[3,'activityInfo']],[3,'joinResultText']])
Z([[6],[[7],[3,'activityInfo']],[3,'joinReturn']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'activityInfo']],[[6],[[7],[3,'activityInfo']],[3,'displayPop']]],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'displayPop']],[3,'key']],[1,'invitedOverTime']],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'displayPop']],[3,'key']],[1,'accept']]]])
Z(z[41])
Z([3,'onClickInviteDialogClose'])
Z([3,'onClickInviteDialogGoDetail'])
Z(z[122])
Z([[7],[3,'isShowInviteOverTimeDialog']])
Z([[7],[3,'animationDialogVisible']])
Z(z[41])
Z([3,'closeAnimationDialog'])
Z([[7],[3,'canShowAnimationDialogBackground']])
Z([[7],[3,'animationDialogDisplayPop']])
Z([3,'animation-dialog'])
Z(z[59])
Z([[7],[3,'showActivityFloat']])
Z([[7],[3,'floatingWindowBid']])
Z([[7],[3,'floatingWindow']])
Z([3,'top: 907rpx'])
Z(z[41])
Z([3,'right: 0rpx'])
Z([3,'setShareCanvas2Img'])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogType']])
Z([3,'main,sub_meituan,sub_waimai,mmp'])
Z([[6],[[7],[3,'popGroupAData']],[3,'poiInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'productInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'qrcodeInfo']])
Z([3,'closePopGroupADialog'])
Z(z[153])
Z([3,'openPopGroupAFace2Face'])
Z([3,'openPopGroupAPoster'])
Z([3,'popGroupALxReport'])
Z([3,'setPopGroupAPosterImgUrl'])
Z([[6],[[7],[3,'popGroupAData']],[3,'commonInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogSource']])
Z(z[148])
Z([[7],[3,'popGroupADialogVisible']])
Z([[6],[[7],[3,'popGroupAData']],[3,'discountInfo']])
Z(z[149])
Z(z[150])
Z(z[151])
Z(z[152])
Z([a,[3,'display: '],[[2,'?:'],[[7],[3,'popGroupADialogVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'popGroupAFace2FaceVisible']])
Z([3,'backPopGroupADialog'])
Z(z[159])
Z(z[160])
Z(z[148])
Z(z[163])
Z(z[149])
Z(z[150])
Z(z[151])
Z(z[152])
Z([a,z[168][1],[[2,'?:'],[[7],[3,'popGroupAFace2FaceVisible']],[1,'flex'],[1,'none']]])
Z(z[170])
Z([3,'mmpShareOfPopGroupA'])
Z(z[159])
Z(z[160])
Z(z[148])
Z(z[163])
Z(z[149])
Z(z[150])
Z(z[151])
Z(z[152])
Z([a,z[168][1],[[2,'?:'],[[7],[3,'popGroupAPosterVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'showOverlayModule']])
Z([3,'closeOverlayModule'])
Z([3,'finishKingKongTask'])
Z([[7],[3,'canCloseCurrentPage']])
Z([[7],[3,'overlayModule']])
Z([[7],[3,'lxparams']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_24=true;
var x=['./sub-activity-inner/new-user-coupon/index/index.wxml','../../../components/page-loading/index.wxml','../../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_24_1()
var bEK=e_[x[0]].i
var oFK=e_[x[0]].j
_ai(bEK,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var xGK=_mz(z,'location',['backgroundStyle',0,'bind:onGetLocation',1,'bind:onGetLocationFail',1,'bind:onLacationComponentReady',2,'hideLoc',3,'icon',4,'locName',5,'locationInit',6,'packageType',7,'sceneToken',8,'shouldNotShowNoLoc',9],[],e,s,gg)
_(r,xGK)
var oHK=_mz(z,'view',['capture-bind:touchstart',11,'class',1,'style',2],[],e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,14,e,s,gg)){fIK.wxVkey=1
var aPK=_v()
_(fIK,aPK)
var tQK=_oz(z,16,e,s,gg)
var eRK=_gd(x[0],tQK,e_,d_)
if(eRK){
var bSK=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
aPK.wxXCkey=3
eRK(bSK,bSK,aPK,gg)
gg.f=cur_globalf
}
else _w(tQK,x[0],1,837)
}
else{fIK.wxVkey=2
var oTK=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',17,'class',1,'navStyle',2,'showBack',3,'title',4,'titlePlace',5,'titleStyle',6],[],e,s,gg)
_(fIK,oTK)
var xUK=_mz(z,'view',['class',24,'id',1,'style',2],[],e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,27,e,s,gg)){oVK.wxVkey=1
var oZK=_n('view')
_rz(z,oZK,'class',28,e,s,gg)
var c1K=_mz(z,'bitc-image',['class',29,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oZK,c1K)
var o2K=_mz(z,'bitc-image',['class',33,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oZK,o2K)
_(oVK,oZK)
}
var fWK=_v()
_(xUK,fWK)
if(_oz(z,37,e,s,gg)){fWK.wxVkey=1
}
var cXK=_v()
_(xUK,cXK)
if(_oz(z,38,e,s,gg)){cXK.wxVkey=1
var l3K=_v()
_(cXK,l3K)
if(_oz(z,39,e,s,gg)){l3K.wxVkey=1
var a4K=_n('view')
var t5K=_v()
_(a4K,t5K)
if(_oz(z,40,e,s,gg)){t5K.wxVkey=1
var b7K=_mz(z,'act-info',['Lxparams',41,'activityInfo',1,'baseInfo',2,'bind:getScrollNumberPosition',3,'bind:onCountOver',4,'inviteShareInfo',5,'navbarHeight',6,'navbarHeightrpx',7,'packUpCouponModule',8],[],e,s,gg)
_(t5K,b7K)
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,50,e,s,gg)){e6K.wxVkey=1
var o8K=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,53,e,s,gg)){x9K.wxVkey=1
var fAL=_mz(z,'task-module',['Lxparams',54,'bind:closeTaskModuleAnimation',1,'bind:finishFirstVisitor',2,'firstVistorModule',3,'id',4,'scrollNumberPosition',5,'showMask',6,'startAnimation',7],[],e,s,gg)
_(x9K,fAL)
}
var o0K=_v()
_(o8K,o0K)
if(_oz(z,62,e,s,gg)){o0K.wxVkey=1
var cBL=_mz(z,'task-module',['Lxparams',63,'bind:startKingKongTask',1,'taskModule',2],[],e,s,gg)
_(o0K,cBL)
}
x9K.wxXCkey=1
x9K.wxXCkey=3
o0K.wxXCkey=1
o0K.wxXCkey=3
_(e6K,o8K)
var hCL=_mz(z,'share-goods-poi-list',['Lxparams',66,'activityInfo',1,'amount',2,'bind:changeFirstTab',3,'bind:changeLoc',4,'bind:changePoi',5,'bind:handdleProductClick',6,'bind:handleShareCard',7,'bind:loadMoreGoods',8,'bind:onClickLoadMore',9,'bind:onReload',10,'bind:setTabTop',11,'bind:switchTab',12,'currentGoodsIndex',13,'currentPoiIndex',14,'currentSecondGoodsIndex',15,'currentSecondPoiIndex',16,'goodsData',17,'id',18,'locName',19,'navbarHeight',20,'packUpGoodsModule',21,'poiModuleData',22,'screenHeight',23,'tabActive',24,'tabFixed',25],[],e,s,gg)
_(e6K,hCL)
}
else if(_oz(z,92,e,s,gg)){e6K.wxVkey=2
var oDL=_v()
_(e6K,oDL)
if(_oz(z,93,e,s,gg)){oDL.wxVkey=1
}
oDL.wxXCkey=1
}
t5K.wxXCkey=1
t5K.wxXCkey=3
e6K.wxXCkey=1
e6K.wxXCkey=3
_(l3K,a4K)
}
else{l3K.wxVkey=2
var cEL=_v()
_(l3K,cEL)
if(_oz(z,94,e,s,gg)){cEL.wxVkey=1
var oFL=_mz(z,'error',['bind:tabErrorBase',95,'btnStyle',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(cEL,oFL)
}
else if(_oz(z,102,e,s,gg)){cEL.wxVkey=2
var lGL=_n('view')
_rz(z,lGL,'class',103,e,s,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,104,e,s,gg)){aHL.wxVkey=1
}
else{aHL.wxVkey=2
var tIL=_mz(z,'error',['bind:tabErrorBase',105,'btnStyle',1,'img',2,'isInner',3,'message',4,'show',5,'textConfirm',6],[],e,s,gg)
_(aHL,tIL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
_(cEL,lGL)
}
else{cEL.wxVkey=3
var eJL=_n('act-over')
_rz(z,eJL,'errorMsg',112,e,s,gg)
_(cEL,eJL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
cEL.wxXCkey=3
cEL.wxXCkey=3
}
l3K.wxXCkey=1
l3K.wxXCkey=3
l3K.wxXCkey=3
}
var hYK=_v()
_(xUK,hYK)
if(_oz(z,113,e,s,gg)){hYK.wxVkey=1
var bKL=_mz(z,'rule-dialog',['Lxparams',114,'baseInfo',1,'invalidType',2,'ruleType',3],[],e,s,gg)
_(hYK,bKL)
}
oVK.wxXCkey=1
oVK.wxXCkey=3
fWK.wxXCkey=1
cXK.wxXCkey=1
cXK.wxXCkey=3
hYK.wxXCkey=1
hYK.wxXCkey=3
_(fIK,xUK)
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,118,e,s,gg)){cJK.wxVkey=1
var oLL=_mz(z,'suprise-coupon-dialog',['Lxparams',119,'bind:clickCouponDialogClose',1,'bind:onClickCouponDialogUse',2,'couponInfo',3,'isFromNew',4,'isShowSupriseAnimation',5,'isShowSupriseOpenBtnAnimation',6,'joinResultText',7,'joinReturn',8],[],e,s,gg)
_(cJK,oLL)
}
var hKK=_v()
_(oHK,hKK)
if(_oz(z,128,e,s,gg)){hKK.wxVkey=1
var xML=_mz(z,'invite-over-time-dialog',['Lxparams',129,'bind:onClickInviteDialogClose',1,'bind:onClickInviteDialogGoDetail',2,'displayPop',3,'isShowInviteOverTimeDialog',4],[],e,s,gg)
_(hKK,xML)
}
var oLK=_v()
_(oHK,oLK)
if(_oz(z,134,e,s,gg)){oLK.wxVkey=1
var oNL=_mz(z,'animation-dialog',['Lxparams',135,'bind:closeAnimationDialog',1,'canShowAnimationDialogBackground',2,'displayPop',3,'id',4,'scrollNumberPosition',5],[],e,s,gg)
_(oLK,oNL)
}
var cMK=_v()
_(oHK,cMK)
if(_oz(z,141,e,s,gg)){cMK.wxVkey=1
var fOL=_mz(z,'activity-float',['bid',142,'floatData',1,'heightValue',2,'lxLab',3,'rightValue',4],[],e,s,gg)
_(cMK,fOL)
}
var cPL=_mz(z,'async-share-canvas-2',['bind:tempfile',147,'dialogType',1,'packageType',2,'poiInfo',3,'productInfo',4,'qrcodeInfo',5],[],e,s,gg)
_(oHK,cPL)
var hQL=_mz(z,'async-pop-group-a-dialog',['bind:close',153,'bind:onCancelClick',1,'bind:onFace2FaceClick',2,'bind:onPosterClick',3,'bind:popGroupALxReport',4,'bind:tempfile',5,'commonInfo',6,'dialogSource',7,'dialogType',8,'dialogVisible',9,'discountInfo',10,'packageType',11,'poiInfo',12,'productInfo',13,'qrcodeInfo',14,'style',15],[],e,s,gg)
_(oHK,hQL)
var oNK=_v()
_(oHK,oNK)
if(_oz(z,169,e,s,gg)){oNK.wxVkey=1
var oRL=_mz(z,'async-pop-group-a-face2face',['bind:close',170,'commonInfo',1,'dialogSource',2,'dialogType',3,'discountInfo',4,'packageType',5,'poiInfo',6,'productInfo',7,'qrcodeInfo',8,'style',9],[],e,s,gg)
_(oNK,oRL)
}
var cSL=_mz(z,'async-pop-group-a-poster',['bind:close',180,'bind:share',1,'commonInfo',2,'dialogSource',3,'dialogType',4,'discountInfo',5,'packageType',6,'poiInfo',7,'productInfo',8,'qrcodeInfo',9,'style',10],[],e,s,gg)
_(oHK,cSL)
var lOK=_v()
_(oHK,lOK)
if(_oz(z,191,e,s,gg)){lOK.wxVkey=1
var oTL=_mz(z,'find-entrance-layer',['bind:closeOverlayModule',192,'bind:finishKingKongTask',1,'canCloseCurrentPage',2,'layerInfo',3,'lxparams',4],[],e,s,gg)
_(lOK,oTL)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
cJK.wxXCkey=1
cJK.wxXCkey=3
hKK.wxXCkey=1
hKK.wxXCkey=3
oLK.wxXCkey=1
oLK.wxXCkey=3
cMK.wxXCkey=1
cMK.wxXCkey=3
oNK.wxXCkey=1
oNK.wxXCkey=3
lOK.wxXCkey=1
lOK.wxXCkey=3
_(r,oHK)
bEK.pop()
oFK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/index/index.wxml'] = [$gwx5_XC_24, './sub-activity-inner/new-user-coupon/index/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/index/index.wxml'] = $gwx5_XC_24( './sub-activity-inner/new-user-coupon/index/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/index/index.js";define("sub-activity-inner/new-user-coupon/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/slicedToArray"),s=require("../../../@babel/runtime/helpers/objectSpread2"),r=t(require("../../../utils/business/errorInfoReport.js")),c=require("../../../utils/param.js"),d=t(require("../../../utils/throttle.js")),l=t(require("../js/share-goods-and-poi.js")),u=t(require("../js/task-tigger.js")),h=require("../../../utils/nav.js"),p=t(require("../../../utils/rpxTranslate.js")),g=require("../../../utils/compare-versions.js"),f=["displayPop","joinReturn","pageAndGift","roleStatus","inviteShareInfo","startStatus","myWallet","floatingWindow","abtest","priceAbtest","giftInfo","notification","sharePopUpExtraInfo","amount","couponAmount","curAvatar","invitedNewUserBonus","toastText","ownerUserType","guideMod"],m=require("../../../pages/base.js"),v=require("../../../adapter/index.js"),y=v.InitPage,I=v.Jsguard,_=v.Login,b=v.Yoda,w=v.wxAPI,S=(v.WM_EventBus,v.eventBus),D=v.getWMCityId,T=v.globalData,k=require("../../../api/analytics.js"),x=k.manual_pv,C=k.event,A=require("../../../utils/pop-group-a-dialog-mixin.js"),P=require("../../../constants.js").URL_PREFIX,L=w.navigateTo,M=require("../../../utils/mix.js"),R=require("../../../api/index.js"),U=R.inviteOverbook,O=R.inviteOverInfo,G=R.inviteCarousel,q=S,j=require("../../../components/wm-sticky/index.outlet.js"),V=require("../../../weapp-redux/index.js").connect;y(M(m({isOnLoad:0,hasShowDialog:!1,hasClickCouponUse:!1,isFromNew:!1,sceneToken:"dj-f0523221169493bb",isAfterShare:!1,hasLocaction:!1,data:{tabFixed:!1,navbarHeight:0,navbarHeightrpx:0,addressName:"未获取定位，请选择",showSharePanel:!1,cardType:"",locationInit:!1,isFromNew:!1,hasReMind:!1,navVisible:!1,canCloseCurrentPage:!0,canShowAnimationDialogBackground:!0,pageLoading:{show:!0},currentGoodsIndex:0,currentPoiIndex:0,currentSecondGoodsIndex:0,currentSecondPoiIndex:0,invalidType:"",isShowSupriseCouponDialog:!1,isShowInviteOverTimeDialog:!1,isShowAcceptDialog:!1,showMsgDialog:!1,ruleShow:!1,qrcodeUrl:"",qrcodePictureUrl:"",Lxparams:{},activityInfo:{},baseInfoRequestReady:!1,baseInfo:{firstOrderRewardAmount:1,firstOrderLimitCompletionTime:1,newerFirstPaidThreshold:1,shareAppletImage:"https://p0.inf.test.sankuai.com/sgbanner/c50ddd72cdd5f96911a91b5728e1a6326969.jpg",shareAppletText:"分享小程序卡片推广文案",ruleText:""},floatingWindow:{},showActivityFloat:!1,floatingWindowBid:{mc:"b_waimai_qn2kyt2z_mc",mv:"b_waimai_qn2kyt2z_mv"},packUpCouponModule:!1,packUpGoodsModule:!1,tabActive:"goods",firstVistorModule:null,taskModule:null,guideModuleStyle:"",overlayModule:null,showMask:!1,animationDialogVisible:!1,animationDialogDisplayPop:null,startAnimation:!1,scrollNumberPosition:null},fspTags:{},onLoad:function(t){var i=t.activityUuid,e=t.orderId,a=t.teamId,o=t.from,n=void 0===o?-999:o,d=t.q,l=t.channel_id,u=t.rule_id,h=t.g_source,g=t.poi_id_str,f=t.spu_id,m=t.sku_id;this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.fspTags.business_app_onlaunch=T.appLaunchTime,this.fspTags.business_page_onload=Date.now();var v=getCurrentPages(),y=wx.getSystemInfoSync()||{},I=y.statusBarHeight,_=y.screenHeight,b=y.system,w=y.app,S=y.appVersion,D=b.indexOf("iOS")>-1,k=D?44:48,x=(0,p.default)(k+I,"rpx");this.setData({screenHeight:_,navbarHeight:k+I,navbarHeightrpx:x,canCloseCurrentPage:this.checkCanCloseCurrentPage(D,w,S),canShowAnimationDialogBackground:this.checkCanShowAnimationDialogBackground(D,b)}),v&&1===v.length&&"sub-activity-new/new-user-coupon/index/index"===v[0].route&&(this.fspTags.business_is_cold_pv=!0),this.loading(!1),this.isSwitchLocaction=!1,T.selectPoiInfo=null,d?(this.activityUuid=(0,c.getQueryString)(decodeURIComponent(d),"activityUuid"),this.orderId=(0,c.getQueryString)(decodeURIComponent(d),"orderId"),this.teamId=(0,c.getQueryString)(decodeURIComponent(d),"teamId"),this.from=(0,c.getQueryString)(decodeURIComponent(d),"from"),this.pramsTeamId=(0,c.getQueryString)(decodeURIComponent(d),"teamId"),this.channel_id=(0,c.getQueryString)(decodeURIComponent(d),"channel_id")||-999,this.rule_id=(0,c.getQueryString)(decodeURIComponent(d),"rule_id")||-999,this.g_source=(0,c.getQueryString)(decodeURIComponent(d),"g_source")):(this.activityUuid=i,this.orderId=e,this.teamId=a,this.from=n,this.pramsTeamId=a,this.channel_id=l||-999,this.rule_id=u||-999,this.g_source=h,this.poi_id_str=g,this.spu_id=f,this.sku_id=m),"store"!==this.from&&"goods"!==this.from||(this.setData({tabActive:this.from}),this.needScrollIntoView=!0),this.fspTags.business_request_start=Date.now(),r.default.raptorSetMetric("SGNewUserCouponOnLoad",1,s(s({},this.getRaptorParams()),{},{isOnLoad:this.isOnLoad}))},checkCanCloseCurrentPage:function(t,i,e){return!0},checkCanShowAnimationDialogBackground:function(t,i){var e=(i||"").split(" "),a=n(e,2)[1];return!t||!((0,g.compareMiniAppVersions)(a,"16.0.0")<0)},loginReload:function(){this.pageReload({isInit:!0})},onUnload:function(){q.off("user:login",this.loginReload)},onLacationComponentReady:function(){this.needLocPageReload()},onShow:function(){var t=this;x({c_id:"c_waimai_e3tnnsrj",val_lab:{custom:{channel_id:this.channel_id,rule_id:this.rule_id,g_source:this.g_source||-999}}});var i=(this.data||{}).animationDialogDisplayPop;this.judgeAnimationDialogVisibleWhenOnShow(i)&&this.closePopGroupADialog((function(){t.setData({animationDialogVisible:!0})})),T.selectPoiInfo&&this.setData({"goodsData.poi":T.selectPoiInfo}),(this.isSwitchLocaction||T.selectPoiInfo)&&this.pageReload({isInit:!1}),"firstShare"!==(i||{}).key&&this.isAfterShare&&this.onLoadPageInfo(),this.isFromNew&&(this.data.activityInfo&&!this.data.activityInfo.joinReturn&&this.setData({isShowSupriseCouponDialog:!1}),this.setData({isFromNew:!0}))},needLocPageReload:function(){var t=this;this.setData({locationInit:!0},(function(){t.setData({locationInit:!1})}))},pageReload:function(t){var i=(t||{}).isInit;i||!this.data.activityInfo.pageAndGift?(this.setData({pageLoading:{show:!0}}),this.onLoadPageInfo(),this.initGoodsModule(!0),this.initPoiModule(!0)):(i||(this.needScrollIntoView=!0),this.resetGoodsRequestParams(this.isSwitchLocaction),this.requestGoodsList(!0),this.resetPoiRequestParams(),this.requestPoiList(!0),this.isSwitchLocaction=!1),T.selectPoiInfo=null},handleScrollTabIntoView:function(){var t=this,i=(this.data.activityInfo.pageAndGift||{}).key,e=this.data,a=e.firstVistorModule,o=e.taskModule;if(!a){var n=o?450:300;this.needScrollIntoView&&"shareGoodsPoi"===i&&setTimeout((function(){wx.pageScrollTo({scrollTop:n,duration:300}),t.needScrollIntoView=!1}),300)}},changeLoc:function(t){try{this.checkLocType=t.detail.type}catch(t){this.checkLocType=""}(0,h.goAddressSelect)()},onGetLocationFail:function(){this.hasLocaction=!1,this.pageReload({isInit:!0})},onGetLocation:function(){this.hasLocaction?this.isSwitchLocaction=!0:(this.hasLoadPage=!0,this.hasLocaction=!0,this.pageReload({isInit:!0}))},onGetLocationMmp:function(t){var i=t.detail,e=i.isScuess;this.hasLocaction=e,this.setData({addressName:i.address||"未获取定位，请选择"}),this.goodsRequestParams?(this.isSwitchLocaction=!0,this.pageReload({isInit:!1})):this.pageReload({isInit:!0})},onReachBottom:function(){try{this.loadMorePoiOrgoods()}catch(t){}},onClickLoadMore:function(){try{this.loadMorePoiOrgoods()}catch(t){}},loadMorePoiOrgoods:function(){"goods"===this.data.tabActive?this.data.goodsData.list.length&&!this.data.goodsData.isEnd&&this.requestGoodsList():this.data.poiModuleData.list.length&&!this.data.poiModuleData.isEnd&&this.requestPoiList()},onLoadPageInfo:function(){var t=this;return o(a().mark((function i(){return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,t.getActivityInfo();case 2:t.getBaseInfo();case 3:case"end":return i.stop()}}),i)})))()},onPageScroll:(0,d.default)((function(t){var i=t.scrollTop,e=i>=10;j.triggerScroll(this.route,i),this.handleScrollTop(i),this.setData({navVisible:e,title:e?"邀新红包":""})}),10),setTabTop:function(t){var i=t.detail;i&&(this.tabTop=i)},handleScrollTop:function(t){this.tabTop>0&&t>=this.tabTop&&!this.data.tabFixed?this.setData({tabFixed:!0}):this.tabTop>0&&t<this.tabTop&&this.data.tabFixed&&this.setData({tabFixed:!1})},goDev:function(){L({url:"/sub_devtools_pages/index"})},getBaseInfo:function(){var t=this;return o(a().mark((function i(){var e,o,n;return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,e={activityUuid:t.activityUuid,teamId:t.pramsTeamId,rule_id:t.rule_id},i.next=4,O(e,"GET");case 4:o=i.sent,r.default.raptorSetMetric("SGNewUserCouponGetBaseInfoApiSuccess",1,s(s({},t.getRaptorParams()),{},{isOnLoad:t.isOnLoad})),t.setData({baseInfo:o||{},baseInfoRequestReady:!0},(function(){o.ruleText&&r.default.raptorSetMetric("SGNewUserCouponGetBaseInfoRenderedSuccess",1,s(s({},t.getRaptorParams()),{},{isOnLoad:t.isOnLoad}))})),i.next=14;break;case 9:i.prev=9,i.t0=i.catch(0),n=i.t0.code,t.setData({baseInfoRequestReady:!0}),5!==n&&t.toast({message:"请求异常，请稍后重试"});case 14:case"end":return i.stop()}}),i,null,[[0,9]])})))()},joinRisk:function(t){var i=t.request_code,e=t.riskResultCode,a={};i&&(a="string"==typeof i?JSON.parse(i):i),701===e&&(this.riskResultCode=e,a.riskResultCode=e,b("risk",a)),704===e&&(a.redirect=!0,a.requestCode=a.request_code,a.riskResultCode=e,b("antiSpider",a))},loginError:function(){this.setData({invalidAct:!0,invalidType:"noLogin",pageLoading:{show:!1}})},onLogin:function(){q.off("user:login",this.loginReload),q.on("user:login",this.loginReload),_()},getCityId:function(t){if(!t)return null;var i=t.actual_city_info,e=t.city_info,a={},o={};return i instanceof Array&&(o=i.find((function(t){return 2===t.level}))),e instanceof Array&&(a=e.find((function(t){return 2===t.level}))),{cityId:a?a.id:"",locCityId:o?o.id:""}},getRaptorParams:function(){var t=this.activityUuid,i=this.channel_id;return{activityUuid:t,cancel_from:this.from||-999,channel_id:i||-999}},getActivityInfo:function(){var t=this;return o(a().mark((function i(){var e,o,n,c,d,l,u,h,p,g;return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(i.prev=0,i.t0=D,!i.t0){i.next=6;break}return i.next=5,D();case 5:i.t0=i.sent;case 6:return e=i.t0,o=t.getCityId(e)||{},n=o.cityId,c=o.locCityId,i.next=10,I.getFinger();case 10:if(i.t1=i.sent,i.t1){i.next=13;break}i.t1="";case 13:return d=i.t1,t.cityId=n,l={fingerprint:d,teamId:t.pramsTeamId,activityUuid:t.activityUuid,orderId:t.orderId,fromShare:t.isAfterShare,cityId:n,locCityId:c,from:t.from,rule_id:t.rule_id,channel_id:t.channel_id},t.pageMetricsHandler&&t.pageMetricsHandler.pointId&&t.pageMetricsHandler.add({step:1}),i.next=19,U(l);case 19:u=i.sent,t.pageMetricsHandler&&t.pageMetricsHandler.pointId&&t.pageMetricsHandler.add({step:2}),r.default.raptorSetMetric("SGInviteOverBookApiSuccess",1,s({isOnLoad:t.isOnLoad},t.getRaptorParams())),t.isAfterShare&&(t.isAfterShare=!1,t.hasReMind=!0),t.joinRisk(u),t.handleData(u),i.next=31;break;case 27:i.prev=27,i.t2=i.catch(0),t.pageMetricsHandler&&t.pageMetricsHandler.pointId&&t.pageMetricsHandler.add({step:"err_end"}).end(),i.t2.code?(h=i.t2.code,p=i.t2.msg,r.default.raptorSetMetric("SGInviteOverBookApiFail",1,s({code:h,msg:p,isOnLoad:t.isOnLoad},t.getRaptorParams())),5===h?t.loginError():11===h||120001===h?(t.toast({message:p}),t.setData({invalidAct:!0,invalidType:"noAct",pageLoading:{show:!1},errorMsg:120001===h?p:"城市无活动"})):t.setData({invalidAct:!0,invalidType:12===h?"noAddr":"noAct",pageLoading:{show:!1}})):(g=i.t2 instanceof Error?"".concat(i.t2):i.t2,r.default.reportErrorInfo("sg-invite-over-book-js-error",g));case 31:case"end":return i.stop()}}),i,null,[[0,27]])})))()},showMsgRemindDialog:function(t){var i=t.detail.value;C({event_type:"view",val_bid:"b_waimai_u6du2pdx_mv",val_lab:{custom:{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,progress_state:this.data.activityInfo.startStatus,activity_id:this.activityUuid,distribution_style:i?6:7,teamId:this.pramsTeamId||this.teamId||-999}}}),this.setData({showMsgDialog:!0})},setCategroyFixHeight:function(){var t=this;try{wx.createSelectorQuery().select("#my-count").boundingClientRect((function(i){var e=(i||{}).top;t.myCountOffsetTop=e})).exec()}catch(t){}},onShareAppMessage:function(t){this.finishFirstShareDialog(),r.default.raptorSetMetric("SGNYCShareMessage",1);var i=(t||{}).target,e=(void 0===i?{}:i).dataset||{},a=e.sharetype,o=e.index,n=this.data.activityInfo.inviteShareInfo,s={title:"邀新赚现金",imageUrl:""};if(n){var d=n.teamId,l=n.activityUuid,u=n.shareTitle,h=n.shareImage;this.teamId=d,this.activityUuid=l,s.title=u,s.imageUrl=h,s.path="".concat(P,"/sub-activity/new-user-coupon/index/index?activityUuid=").concat(this.activityUuid,"&teamId=").concat(this.teamId,"&orderId=").concat(this.orderId,"&from=1&channel_id=").concat(this.channel_id,"&rule_id=").concat(this.rule_id,"&g_source=sg_411")}if("award-share"===a){var p=this.data.activityInfo.invite.records[o],g=p.teamId,f=p.activityUuid,m=p.status,v=p.shareTitle,y=p.shareImage;8!==m&&(s={title:v,imageUrl:y,path:"".concat(P,"/sub-activity/new-user-coupon/index/index?activityUuid=").concat(f,"&teamId=").concat(g,"&orderId=").concat(this.orderId,"&from=1&channel_id=").concat(this.channel_id,"&rule_id=").concat(this.rule_id,"&g_source=sg_411")})}var I=this.data,_=I.popGroupAData,b=I.shareCanvas2Img;if("bottom-option"===a){var w=(_||{}).commonInfo||{},S=w.sub_card_title,D=w.path,T=(0,c.getQueryString)(D||"","redirectUrl");return{title:S,path:D.replace(encodeURIComponent(T),encodeURIComponent("".concat(T,"&team_id=").concat(this.teamId))),imageUrl:b}}return this.hasReMind||(this.isAfterShare=!0),s},onClickCouponDialogClose:function(t){var i=this,e=t.detail,a=(void 0===e?{}:e).clickType,o=this.data.activityInfo,n=o.ownerCouponSwitch,s=o.directLabel,r=o.newOldUser,c=o.owner,d=o.joinResultText;n?this.autoCloseInviteDialog(0,null,r?function(){i.goToNewLanding()}:null):"single"===s?(this.autoCloseInviteDialog(0),d&&!this.hasClickCouponUse&&this.toast({message:d})):this.hasClickCouponUse||(d&&c?this.autoCloseInviteDialog(0,d):(this.hasClickCouponUse=!0,this.goToNewLanding())),"close-btn"!==a&&"share"!==a||this.autoCloseInviteDialog(0)},onClickInviteDialogClose:function(t){var i=t.detail,e=(this.data.activityInfo||{}).startStatus;C({event_type:"click",val_bid:"isButton"===i?"b_waimai_u6du2pdx_mc":"b_waimai_nak4emjx_mc",val_lab:{custom:{progress_state:e,activity_id:this.activityUuid,channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,teamId:this.pramsTeamId||this.teamId||-999}}}),this.setData({isShowInviteOverTimeDialog:!1})},autoCloseInviteDialog:function(t,i,e){var a=this;t=0===t?1:t,setTimeout((function(){a.hasClickCouponUse||(a.hasClickCouponUse=!0,a.setData({isShowSupriseOpenBtnAnimation:!0},(function(){setTimeout((function(){a.setData({isShowSupriseAnimation:!0},(function(){setTimeout((function(){e&&e(),a.setData({isShowSupriseCouponDialog:!1})}),500),i&&a.toast({message:i})}))}),1e3)}),2e3))}),t||2e3)},onClickInviteDialogGoDetail:function(){"shareGoodsPoi"!==this.abtest?(wx.pageScrollTo({scrollTop:this.myCountOffsetTop+30,duration:0}),this.setData({isShowInviteOverTimeDialog:!1})):this.goMyWallet()},goMyWallet:(0,d.default)((function(){var t=this.data.Lxparams,i=t.abtest,e=t.activity_user_type,a=t.cancel_from,o=t.channel_id,n=t.rule_id,s=t.teamId,r=(this.data||{}).activityInfo,c=(r||{}).inviteShareInfo,d=r.giftInfo.progress.status;L({url:"/sub-activity-inner/new-user-coupon/collection_award/index?activityUuid=".concat(this.data.activityUuid,"&inviteShareInfo=").concat(JSON.stringify(c||""),"&channel_id=").concat(o,"&rule_id=").concat(n,"&status=").concat(d,"&abtest=").concat(i,"&activity_user_type=").concat(e,"&cancel_from=").concat(a,"&teamId=").concat(s)})}),300),goToNewLanding:function(){this.isFromNew=!0,L({url:"/sub-activity/new-landing/index?from=2&activityUuid=".concat(this.activityUuid,"&teamId=").concat(this.pramsTeamId,"&scene=inviteOverbook")})},_lxViewClick:function(t,i,e){C({event_type:t,val_bid:i,val_lab:{custom:s(s({},e),{},{channel_id:this.channel_id||-999,rule_id:this.rule_id||-999})}})},judgeAnimationDialogVisibleOfIndexAPI:function(t){return!!t&&("firstVisitor"===t.key||"entranceTask"===t.key)},judgeAnimationDialogVisibleWhenOnShow:function(t){return!!t&&"firstShare"===t.key},getAnimationDialogDisplayPop:function(t){return t?"firstVisitor"!==t.key&&"entranceTask"!==t.key&&"firstShare"!==t.key?null:t:null},closeAnimationDialog:function(t){var i=this;switch((t.detail||{}).key){case"firstVisitor":this.finishFirstVisitorDialog();break;case"entranceTask":this.finishKingKongTaskDialog();break;default:var e=this.playDialogAnimation(),a=setTimeout((function(){i.data.animationDialogDisplayPop&&i.data.animationDialogDisplayPop.firstShareAmount>0?i.setData({"activityInfo.giftInfo.gift.cnt":i.getIncreasedBonusAmount(i.data.animationDialogDisplayPop.firstShareAmount),animationDialogVisible:!1,animationDialogDisplayPop:null}):i.setData({animationDialogVisible:!1,animationDialogDisplayPop:null}),clearTimeout(a)}),e)}},getSplitModule:function(t){var i={firstVistorModule:null,taskModule:null,overlayModule:null};return t?("firstVisitor"===t.key&&(i.firstVistorModule=t),"task"===t.key&&(i.taskModule=t),i):i},handleData:function(t){var i=this;if(t){var a=t.displayPop,o=t.joinReturn,n=t.pageAndGift,c=t.roleStatus,d=t.inviteShareInfo,l=t.startStatus,u=t.myWallet,h=t.floatingWindow,p=void 0===h?{}:h,g=t.abtest,m=t.priceAbtest,v=t.giftInfo,y=t.notification,I=t.sharePopUpExtraInfo,_=t.amount,b=t.couponAmount,w=t.curAvatar,S=t.invitedNewUserBonus,D=t.toastText,T=t.ownerUserType,k=t.guideMod,x=e(t,f);D&&this.toast({message:D}),this.abtest=g,this.priceAbtest=m,this.user_type=T;var A=t.backGroundImage,P=t.backGroundColor,L=!1;p&&p.image&&p.scheme&&(L=!0),!n||"iA"!==n.key&&"iB"!==n.key&&"shareGoodsPoi"!==n.key||this.handleCarouselData(),n&&"iA"===n.key&&(A="https://p0.meituan.net/travelcube/2219abd39abd7c4ce7c62e17370e5a72326877.png",P="#FFEDDA"),n&&"shareGoodsPoi"===n.key&&this.setAdaptorDataOfPopGroupA({curAvatar:w,amount:_,couponAmount:b,invitedNewUserBonus:S,priceAbtest:m,teamId:this.pramsTeamId||this.teamId||-999,roleStatus:c,ownerUserType:T}),n&&(t.ownerCouponSwitch&&t.couponStatusText&&this.toast({message:t.couponStatusText}),n.title=(n.title||"").split("#"),n.buddleTextArr=(n.buddleText||"").split("#"),n.couponList&&n.couponList.length&&n.couponList.forEach((function(t){t.couponNameArr=(t.couponName||"").split("#")}))),o&&(o.desc=this.handleHightText(o.desc)),t.joinResultText&&!a&&this.toast({message:t.joinResultText}),u&&(u.msgRemind.tips=this.handleHightText(u.msgRemind.tips));var M={cnt:0},R={cnt:0},U="";v&&(M=v.gift?s(s({},v.gift),{},{cnt:Number(v.gift.cnt)||0}):M,R=v.progress?s({},v.progress):R,U=v.tips||"");var O=p||{},G=O.image,q=O.scheme,j=y||{},V=j.detail,H=j.summary;this.teamId=d?d.teamId:"";var N=this.getSplitModule(k),F=N.firstVistorModule,B=N.taskModule,W=N.overlayModule,E={invalidAct:!1,invalidType:"",activityInfo:s(s({displayPop:a,joinReturn:o,pageAndGift:n,inviteShareInfo:d,myWallet:u,startStatus:l,roleStatus:c,amount:_,couponAmount:b,curAvatar:w,invitedNewUserBonus:S,sharePopUpExtraInfo:I},x),{},{backGroundImage:A,backGroundColor:P,giftInfo:{gift:M,progress:R,tips:U},notification:{detail:V,summary:H}}),firstVistorModule:F,taskModule:B,overlayModule:W,showMask:!!F,animationDialogVisible:this.judgeAnimationDialogVisibleOfIndexAPI(a),animationDialogDisplayPop:this.getAnimationDialogDisplayPop(a),activityInfoError:!1,isActivityFinish:!1,Lxparams:{abtest:"invite_new_cash_scene_page_share,".concat(this.abtest||-999,";invite_new_cash_scene_product_price_group,").concat(this.priceAbtest||-999)||-999,activity_id:this.activityUuid,teamId:this.pramsTeamId||this.teamId||-999,progress_state:l,activity_user_type:c,cancel_from:this.from||-999,channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,user_type:this.user_type||-999},pageLoading:{show:!1},showActivityFloat:L,floatingWindow:{icon:G||"",url:q||""}};this.setPopGroupALxGlobalParams({activity_id:this.activityUuid,cancel_from:this.from||-999,progress_state:l});var Q=(a||{}).key,J=void 0===Q?"":Q,z={progress_state:l,activity_id:this.activityUuid,channel_id:this.channel_id||-999,rule_id:this.rule_id||-999,teamId:this.pramsTeamId||this.teamId||-999,user_type:this.user_type};switch(J){case"surprise":E.isShowSupriseCouponDialog=!0,t.owner?this.autoCloseInviteDialog(2500,t.joinResultText):t.ownerCouponSwitch?this.autoCloseInviteDialog(2500,null,t.newOldUser?function(){i.goToNewLanding()}:null):"single"===t.directLabel?this.autoCloseInviteDialog(2500,t.joinResultText):this.autoCloseInviteDialog(2500,null,(function(){i.goToNewLanding()})),C({event_type:"view",val_bid:"b_waimai_u6du2pdx_mv",val_lab:{custom:s({distribution_style:4},z)}});break;case"invitedOverTime":E.isShowInviteOverTimeDialog=!0,C({event_type:"view",val_bid:"b_waimai_u6du2pdx_mv",val_lab:{custom:s({distribution_style:"invitedRemind"===J?3:1},z)}});break;case"accept":C({event_type:"view",val_bid:"b_waimai_u6du2pdx_mv",val_lab:{custom:s({distribution_style:2},z)}}),E.isShowInviteOverTimeDialog=!0}1===l&&(E.invalidAct=!0,E.invalidType="noAct"),this.metricsFMP(s({},E),{key:"fst"},(function(){i.pageMetricsHandler&&i.pageMetricsHandler.pointId&&i.pageMetricsHandler.add({step:3}).end(),i.setCategroyFixHeight(),i.data.activityInfo&&i.data.activityInfo.backGroundColor&&i.data.activityInfo.backGroundImage&&i.data.activityInfo.pageAndGift&&i.data.activityInfo.explain&&i.data.activityInfo.myWallet&&i.data.activityInfo.invite&&r.default.raptorSetMetric("SGInviteOverBookRenderedSuccess",1,s({isOnLoad:i.isOnLoad},i.getRaptorParams())),i.isOnLoad=1,i.handleScrollTabIntoView()}))}},handleCarouselData:function(){var t=this;return o(a().mark((function i(){var e;return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,i.next=3,G();case 3:e=i.sent,t.setData({"activityInfo.carouselList":e}),i.next=9;break;case 7:i.prev=7,i.t0=i.catch(0);case 9:case"end":return i.stop()}}),i,null,[[0,7]])})))()},handleHightText:function(t){return t&&t.indexOf("#")>0?t.split("#"):t},onNavbarHeightConfirm:function(t){var i=t.detail,e=(0,p.default)(i.height,"rpx");this.setData({navbarHeight:i.height,navbarHeightrpx:e})},onCountOver:function(t){var e=t.detail.index,a=this.data.activityInfo.pageAndGift.couponList[e];a.userCouponStatus=2,this.setData(i({},"activityInfo.pageAndGift.couponList[".concat(e,"]"),a))},scrollToTabTop:function(){var t=this;this.data.tabFixed&&wx.nextTick((function(){wx.pageScrollTo({scrollTop:t.tabTop+4,duration:0})}))},changeFirstTab:function(t){var i=t.detail;i!==this.data.tabActive&&(this.setData({tabActive:i}),this.scrollToTabTop())},getScrollNumberPosition:function(t){var i=t.detail,e=i.top,a=i.left;this.setData({scrollNumberPosition:{top:e,left:a}})},closeOverlayModule:function(){this.setData({showOverlayModule:!1})},resetTabsHeight:function(){var t=this.selectComponent("#share-goods-poi-list");t&&t.tabHeightChange()}}),l.default,V((function(t){return{addressName:t.recipient.address}}),(function(){return{}})),A,u.default));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/index/index.js'});require("sub-activity-inner/new-user-coupon/index/index.js");$gwx5_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_25 || [];
function gz$gwx5_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'background-image:url(https://p0.meituan.net/travelcube/941a21d9b2ef6f5280ae0e3eba9b8e7d369143.png);background-size:750rpx 766rpx;background-position: 0 0;'])
Z([3,'我的账户'])
Z([3,'middle'])
Z([3,'font-size:36rpx;letter-spacing:0;line-height:36rpx;font-weight:500;'])
Z([3,'scrollToLower'])
Z([3,'page-wrapper'])
Z([1,150])
Z([3,'list'])
Z([[2,'>'],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'records']])
Z(z[11])
Z([3,'coin-list-item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_25=true;
var x=['./sub-activity-inner/new-user-coupon/my-wallet/index.wxml','../../common/page-loading/index.wxml','../../common/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_25_1()
var aVL=e_[x[0]].i
var tWL=e_[x[0]].j
_ai(aVL,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var eXL=_v()
_(r,eXL)
var bYL=_oz(z,1,e,s,gg)
var oZL=_gd(x[0],bYL,e_,d_)
if(oZL){
var x1L=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
eXL.wxXCkey=3
oZL(x1L,x1L,eXL,gg)
gg.f=cur_globalf
}
else _w(bYL,x[0],1,113)
var o2L=_mz(z,'nav-bar',['showBack',-1,'navStyle',2,'title',1,'titlePlace',2,'titleStyle',3],[],e,s,gg)
_(r,o2L)
var f3L=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',6,'class',1,'lowerThreshold',2,'type',3],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,10,e,s,gg)){c4L.wxVkey=1
var h5L=_v()
_(c4L,h5L)
var o6L=function(o8L,c7L,l9L,gg){
var tAM=_mz(z,'view',['listItem',-1,'class',15],[],o8L,c7L,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,16,o8L,c7L,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,17,o8L,c7L,gg)){bCM.wxVkey=1
}
eBM.wxXCkey=1
bCM.wxXCkey=1
_(l9L,tAM)
return l9L
}
h5L.wxXCkey=2
_2z(z,13,o6L,e,s,gg,h5L,'item','index','index')
}
c4L.wxXCkey=1
_(r,f3L)
aVL.pop()
tWL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/my-wallet/index.wxml'] = [$gwx5_XC_25, './sub-activity-inner/new-user-coupon/my-wallet/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/my-wallet/index.wxml'] = $gwx5_XC_25( './sub-activity-inner/new-user-coupon/my-wallet/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/my-wallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/my-wallet/index.js";define("sub-activity-inner/new-user-coupon/my-wallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../utils/business/errorInfoReport.js")),i=require("../../../pages/base.js"),o=require("../../../adapter/index.js"),s=o.InitPage,c=o.Login,u=require("../../../api/index.js"),d=u.inviteMyWallet,l=u.inviteRecords,p=require("../../../api/analytics.js").manual_pv;s(i({data:{records:[],activityInfo:{},pageLoading:{show:!0},isLoadingRecord:!1,navVisible:!1,page:{from:0,limit:10,hasMore:!0}},onLoad:function(e){var t=e.channel_id,r=e.rule_id;this.channel_id=t||-999,this.rule_id=r||-999,wx.hideShareMenu(),this.getAwardList()},onShow:function(){var e=this;return a(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return p({c_id:"c_waimai_5384el90",val_lab:{custom:{channel_id:e.channel_id||-999,rule_id:e.rule_id||-999}}}),e.loading(!1),t.next=4,e.getBaseInfo({isFirst:!0});case 4:case"end":return t.stop()}}),t)})))()},getBaseInfo:function(){var e=this;return a(r().mark((function t(){var a,i,o,s,u,l,p,f,h,g,m,v,w,L,b,x;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,d("","GET");case 3:a=t.sent,i=a.myProcess,o=a.amount,s=a.ruleText,l=(u=i||{}).totalAmount,p=void 0===l?"0":l,f=u.onTheWay,h=void 0===f?"0":f,g=u.onTheWayText,m=void 0===g?"":g,v=u.withdrawnAmount,w=void 0===v?"0":v,e.setData({activityInfo:{myProcess:{totalAmount:p,onTheWay:h,onTheWayText:m,withdrawnAmount:w},amount:o,ruleText:s},pageLoading:{show:!1},showCountFloat:"0"!==o},(function(){n.default.raptorSetMetric("SGGetMyWalletInfoRenderedSuccess",1)})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),t.t0.code?(L=t.t0.code,b=t.t0.msg,n.default.raptorSetMetric("SGGetMyWalletInfoApiFail",1,{code:L,msg:b}),5===L?c():(e.setData({pageLoading:{show:!1}}),e.toast({message:"请求异常，请稍后重试"}))):(x=t.t0 instanceof Error?"".concat(t.t0):t.t0,n.default.reportErrorInfo("sg-get-my-wallet-info-js-error",x));case 14:case"end":return t.stop()}}),t,null,[[0,11]])})))()},getAwardList:function(){var e=arguments,i=this;return a(r().mark((function a(){var o,s,c,u,d,p,f,h,g;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=e.length>0&&void 0!==e[0]&&e[0],i.setData({isLoadingRecords:!0}),r.prev=2,s=i.data.page,c=s.from,u=s.limit,r.next=6,l({from:c,limit:u},"GET");case 6:d=r.sent,p=d.pageInfo,f=d.records,h=void 0===f?[]:f,n.default.raptorSetMetric("SGGetAwardListApiSuccess",1),g={},h&&h.length>0&&(g.records=o?h:i.data.records.concat(h)),g.page=p,g.page.from+=10,g.isLoadingRecords=!1,i.setData(t({},g),(function(){h&&n.default.raptorSetMetric("SGGetAwardListRenderedSuccess",1)})),r.next=22;break;case 19:r.prev=19,r.t0=r.catch(2),i.setData({isLoadingRecords:!1});case 22:case"end":return r.stop()}}),a,null,[[2,19]])})))()},scrollToLower:function(){var e=this.data,t=e.isLoadingRecords,r=e.page.hasMore;!t&&r&&this.getAwardList()}}));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/my-wallet/index.js'});require("sub-activity-inner/new-user-coupon/my-wallet/index.js");$gwx5_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_26 || [];
function gz$gwx5_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poi-item'])
Z([3,'onSelectPoi'])
Z(z[0])
Z([[7],[3,'index']])
Z([1,78])
Z([1,'background: #FFFFFF; border: 1px solid #E0E0E0; border-radius: 10rpx; margin-right: 16rpx; flex-shrink: 0; overflow: hidden;'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'poi']],[3,'pic_url']])
Z(z[4])
Z([[6],[[7],[3,'poi']],[3,'high_commission_label']])
Z([3,'background-color: #f5f5f5'])
Z([3,'选择商家'])
Z([3,'middle'])
Z([3,'page-container'])
Z([[7],[3,'isLoading']])
Z([[8],'show',[[7],[3,'isLoading']]])
Z([3,'page-loading'])
Z([[7],[3,'isEmpty']])
Z([3,'#F5F5F5'])
Z([3,'onSwitchAddress'])
Z([3,'no-addr-new'])
Z(z[20])
Z([1,true])
Z([[4],[[5],[1,'没有可选择的门店哦~']]])
Z(z[22])
Z([3,'切换地址'])
Z([[2,'!'],[[7],[3,'searchName']]])
Z([3,'b_waimai_7ujlf5m5_mv'])
Z([3,'lxAllPoiView'])
Z(z[22])
Z([3,'all-poi-item'])
Z([[7],[3,'poiList']])
Z([3,'b_waimai_ruidvccl_mv'])
Z([3,'lxPoiView'])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z(z[22])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[6],[[7],[3,'item']],[3,'poi_id_str']]])
Z([[9],[[9],[[8],'poi',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectPoi',[[7],[3,'selectPoi']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_26=true;
var x=['./sub-activity-inner/select-poi/index.wxml','../../components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["poi-item"]=function(e,s,r,gg){
var z=gz$gwx5_XC_26_1()
var b=x[0]+':poi-item'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/select-poi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2],[],e,s,gg)
var oD=_mz(z,'lazyload-image',['height',4,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_26_1()
var xEM=e_[x[0]].i
var oFM=e_[x[0]].j
_ai(xEM,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var fGM=_mz(z,'nav-bar',['showBack',-1,'navStyle',10,'title',1,'titlePlace',2],[],e,s,gg)
_(r,fGM)
var cHM=_n('view')
_rz(z,cHM,'class',13,e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,14,e,s,gg)){hIM.wxVkey=1
var oJM=_v()
_(hIM,oJM)
var cKM=_oz(z,16,e,s,gg)
var oLM=_gd(x[0],cKM,e_,d_)
if(oLM){
var lMM=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oJM.wxXCkey=3
oLM(lMM,lMM,oJM,gg)
gg.f=cur_globalf
}
else _w(cKM,x[0],1,2365)
}
else if(_oz(z,17,e,s,gg)){hIM.wxVkey=2
var aNM=_mz(z,'error',['bgColor',18,'bind:tabErrorBase',1,'btnStyle',2,'img',3,'isInner',4,'messageList',5,'show',6,'textConfirm',7],[],e,s,gg)
_(hIM,aNM)
}
else{hIM.wxVkey=3
var tOM=_v()
_(hIM,tOM)
if(_oz(z,26,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'lx-event',['bid',27,'bind:moduleOnShow',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
_(tOM,ePM)
}
var bQM=_v()
_(hIM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_mz(z,'lx-event',['bid',32,'bind:moduleOnShow',1,'data-poiidstr',2,'needTrigger',3,'uniqueKey',4],[],oTM,xSM,gg)
var oXM=_v()
_(hWM,oXM)
var cYM=_oz(z,38,oTM,xSM,gg)
var oZM=_gd(x[0],cYM,e_,d_)
if(oZM){
var l1M=_1z(z,37,oTM,xSM,gg) || {}
var cur_globalf=gg.f
oXM.wxXCkey=3
oZM(l1M,l1M,oXM,gg)
gg.f=cur_globalf
}
else _w(cYM,x[0],1,3446)
_(fUM,hWM)
return fUM
}
bQM.wxXCkey=4
_2z(z,31,oRM,e,s,gg,bQM,'item','index','')
tOM.wxXCkey=1
tOM.wxXCkey=3
}
hIM.wxXCkey=1
hIM.wxXCkey=3
hIM.wxXCkey=3
_(r,cHM)
xEM.pop()
oFM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/select-poi/index.wxml'] = [$gwx5_XC_26, './sub-activity-inner/select-poi/index.wxml'];else __wxAppCode__['sub-activity-inner/select-poi/index.wxml'] = $gwx5_XC_26( './sub-activity-inner/select-poi/index.wxml' );
	;__wxRoute = "sub-activity-inner/select-poi/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/select-poi/index.js";define("sub-activity-inner/select-poi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/nav.js"),s=e(require("../../utils/throttle.js")),o=e(require("../../utils/business/errorInfoReport.js")),n=require("../../api/analytics.js"),c=n.manual_pv,l=n.event,p=require("../../api/index.js").inviteSearchNearPoiByName,h=require("../../pages/base.js"),d=require("../../adapter/index.js"),u=d.InitPage,_=d.globalData,m=require("../../utils/mix.js"),g=require("../../weapp-redux/index.js").connect;u(m(h({data:{isLoading:!0,showAll:!1,pagination:{hasMore:!0,pageSize:20,pageNum:0},locName:"未获取定位，请选择",isLoadingPois:!1},onLoad:function(e){var a=e||{},i=a.poi_id_str,t=a.from_page;this.poi_id_str=i,this.from_page=t,"new-user-coupon"===this.from_page&&this.onSearchPoi({poi_id_str:i}),_.selectPoiInfo=null},onShow:function(){c({c_id:"c_waimai_rkryp0fc"}),this.loading(!1),"address-select"===this.from_page&&this.onSearch()},onKeyInput:function(e){this.searchName=e.detail.value.trimStart(),this.data.showClear&&this.setData({showClear:!1})},onSearchClick:function(){l({event_type:"click",val_bid:"b_waimai_9bwy9jcb_mc",val_lab:{keyword:this.searchName||-999}}),this.onSearch()},onSearch:function(){this.searchName||this.setData({searchName:""}),this.setData({pagination:{hasMore:!0,pageSize:20,pageNum:0}}),this.onSearchPoi({searchName:this.searchName})},onClearKey:function(){this.setData({showClear:!1,searchName:"",pagination:{hasMore:!0,pageSize:20,pageNum:0}}),this.searchName="",this.onSearchPoi({poi_id_str:this.poi_id_str})},onSearchPoi:function(){var e=arguments,r=this;return t(a().mark((function t(){var s,n,c,h,d,u,_,m,g,v,f,N,S;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=e.length>0&&void 0!==e[0]?e[0]:{},r.error(),c=(n=s||{}).poi_id_str,h=n.searchName,d=n.selectedPoi,u=r.data.pagination,_=u.pageNum,m=u.pageSize,0===r.data.pagination.pageNum&&r.setData({isLoading:!0,searchName:h,isEmpty:!1,showAll:!1}),a.prev=5,a.next=8,p(i(i({},s),{},{pageNum:_,pageSize:m}));case 8:if(a.t0=a.sent,a.t0){a.next=11;break}a.t0={};case 11:g=a.t0,o.default.raptorSetMetric("SGinviteSearchNearPoiByNameApiSuccess",1),v={selectPoi:c||d||"",searchName:s.searchName,showClear:!!s.searchName,isLoading:!1,isEmpty:!g.list||0===g.list.length,poiList:0===_?g.list||[]:r.data.poiList.concat(g.list),pagination:{pageNum:_,pageSize:m,hasMore:!0}},g.pagination&&g.pagination.nextPage?v.pagination.pageNum=g.pagination.nextPage:v.pagination.hasMore=!1,r.setData(v,(function(){o.default.raptorSetMetric("SGinviteSearchNearPoiByNameRenderedSuccess",1)})),g.list&&g.list.length&&l({event_type:"view",val_bid:"b_waimai_7ujlf5m5_mv",val_lab:{keyword:s.searchName||-999,supply_status:1}}),g.list&&0!==g.list.length||r.lxSwitchAddressView(),a.next=23;break;case 20:a.prev=20,a.t1=a.catch(5),a.t1.code?(f=a.t1.code,N=a.t1.msg,o.default.raptorSetMetric("SGInviteSearchNearPoiByNameApiFail",1,{code:f,msg:N}),12===a.t1.code&&0===r.data.pagination.pageNum?r.setData({isLoading:!1,poiList:[],isEmpty:!0}):r.data.pagination.pageNum>0?r.setData({isLoadingPois:!1}):(r.setError(s),r.setData({isLoading:!1,poiList:[]}))):(S=a.t1 instanceof Error?"".concat(a.t1):a.t1,o.default.reportErrorInfo("sg-on-search-poi-js-error",S));case 23:case"end":return a.stop()}}),t,null,[[5,20]])})))()},setError:function(e){var a=this;this.error({ok:function(){a.setData({isLoading:!0}),a.onSearchPoi(e)},message:"网络走丢了",img:"no-net",textOK:"重新加载",bgColor:"#F5F5F5"})},onSelectPoi:function(e){var a=(e||{}).currentTarget,i=(void 0===a?{}:a).dataset,t=(void 0===i?{}:i).index,r={poi_id_str:"",poi_name:""};if(t>-1){var s=this.data.poiList[t]||{},n=s.poi_id_str,c=s.name;r={poi_id_str:n,poi_name:c}}this.setData({selectPoi:r.poi_id_str},(function(){_.selectPoiInfo=r,wx.navigateBack({fail:function(e){o.default.reportErrorInfo("SGInviteSelectPoiBackjsError","".concat(e))}})})),l({event_type:"click",val_bid:"b_waimai_ruidvccl_mc",val_lab:{keyword:this.searchName||-999,poi_id:r.poi_id_str||-999}})},onSwitchAddress:function(){l({event_type:"click",val_bid:"b_waimai_n5u4655v_mc",val_lab:{keyword:this.searchName||-999,supply_status:0}}),(0,r.goAddressSelect)()},lxPoiView:function(e){var a=(e||{}).currentTarget.dataset.poiidstr;l({event_type:"view",val_bid:"b_waimai_ruidvccl_mv",val_lab:{keyword:this.searchName||-999,poi_id:a||-999}})},lxAllPoiView:function(){l({event_type:"view",val_bid:"b_waimai_ruidvccl_mv",val_lab:{keyword:this.searchName||-999,poi_id:-999}})},lxSwitchAddressView:function(){l({event_type:"view",val_bid:"b_waimai_7ujlf5m5_mv",val_lab:{keyword:this.searchName||-999,supply_status:0}})},onReachBottom:function(){this.data.pagination.hasMore&&this.onSearchPoi({searchName:this.searchName,selectedPoi:this.poi_id_str})},onLocClick:(0,s.default)((function(){l({event_type:"click",val_bid:"b_waimai_mfuz4nft_mc"}),this.from_page="address-select",(0,r.goAddressSelect)()}),500),onGetLocationmmp:function(){this.setData({pagination:{pageNum:0,hasMore:!0,pageSize:20}}),"address-select"===this.from_page&&this.onSearchPoi({searchName:this.searchName})}}),g((function(e){return{locName:e.recipient.address}}),(function(){return{}}))));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/select-poi/index.js'});require("sub-activity-inner/select-poi/index.js");$gwx5_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_27 || [];
function gz$gwx5_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_27=true;
var x=['./sub-activity-inner/shopping-cash/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/shopping-cash/index/index.wxml'] = [$gwx5_XC_27, './sub-activity-inner/shopping-cash/index/index.wxml'];else __wxAppCode__['sub-activity-inner/shopping-cash/index/index.wxml'] = $gwx5_XC_27( './sub-activity-inner/shopping-cash/index/index.wxml' );
	;__wxRoute = "sub-activity-inner/shopping-cash/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/shopping-cash/index/index.js";define("sub-activity-inner/shopping-cash/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../adapter/index.js"),t=require("../../../utils/mix.js"),i=function(r){for(var t=Object.keys(r),i=[],n=t.length-1;n>-1;--n){var c=t[n],a=r[c];if(""!==a&&null!=a){var u=e(a);a&&"object"===u&&(a=JSON.stringify(a)),i.push("".concat(c,"=").concat(a))}}return i.join("&")},n=r.wxAPI.redirectTo,c={onLoad:function(e){n({url:"".concat("/sub-activity/spell-lucky/index/index","?").concat(i(e))})}};(0,r.InitPage)(t(c));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/shopping-cash/index/index.js'});require("sub-activity-inner/shopping-cash/index/index.js");$gwx5_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_28 || [];
function gz$gwx5_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-recommend'])
Z([[6],[[6],[[7],[3,'productInfo']],[3,'productList']],[3,'length']])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'productInfo']],[3,'productList']])
Z(z[2])
Z([3,'goBuy'])
Z([3,'product-item-act'])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([[6],[[7],[3,'item']],[3,'poi_id']])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z([[6],[[7],[3,'item']],[3,'sku_id']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'reportPoiView'])
Z(z[8])
Z([[7],[3,'item']])
Z([1,167])
Z([1,'border-radius: 12rpx;'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'picture']])
Z([1,222])
Z([3,'reportMoreBtn'])
Z([[6],[[7],[3,'productInfo']],[3,'productHasMore']])
Z([[6],[[6],[[7],[3,'poiInfo']],[3,'poiList']],[3,'length']])
Z([3,'poi-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poiList']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poiList']],[3,'length']],[1,0]]])
Z([3,'onClickPoiItemClick'])
Z([3,'onDiscountClick'])
Z([3,'onPoiListItemShowView'])
Z([3,'onProductClick'])
Z([3,'onProductItemShow'])
Z([3,'onShopBuyClick'])
Z([3,'onShopClick'])
Z([[6],[[7],[3,'poiInfo']],[3,'poiList']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poiHasMore']],[[6],[[7],[3,'poiInfo']],[3,'poiList']]],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poiList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_28=true;
var x=['./sub-activity-inner/shopping-packet/components/product-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_28_1()
var e4M=_n('view')
_rz(z,e4M,'class',0,e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,1,e,s,gg)){b5M.wxVkey=1
var x7M=_v()
_(b5M,x7M)
var o8M=function(c0M,f9M,hAN,gg){
var cCN=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-poi-id-str',3,'data-poiid',4,'data-scheme',5,'data-skuid',6,'data-spuid',7],[],c0M,f9M,gg)
var oDN=_mz(z,'midas-simple',['bind:impressionend',14,'data-index',1,'data-product',2],[],c0M,f9M,gg)
var lEN=_mz(z,'lazyload-image',['height',17,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],c0M,f9M,gg)
_(oDN,lEN)
_(cCN,oDN)
_(hAN,cCN)
return hAN
}
x7M.wxXCkey=4
_2z(z,4,o8M,e,s,gg,x7M,'item','idx','idx')
var aFN=_n('midas-simple')
_rz(z,aFN,'bind:impressionend',22,e,s,gg)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,23,e,s,gg)){tGN.wxVkey=1
}
tGN.wxXCkey=1
_(b5M,aFN)
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,24,e,s,gg)){o6M.wxVkey=1
var eHN=_n('view')
_rz(z,eHN,'class',25,e,s,gg)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,26,e,s,gg)){bIN.wxVkey=1
var xKN=_mz(z,'poi-list-activity',['bind:onClickPoiItem',27,'bind:onDiscountClick',1,'bind:onPoiListItemShow',2,'bind:onProductClick',3,'bind:onProductItemShow',4,'bind:onShopBuyClick',5,'bind:onShopClick',6,'poiList',7],[],e,s,gg)
_(bIN,xKN)
}
var oJN=_v()
_(eHN,oJN)
if(_oz(z,35,e,s,gg)){oJN.wxVkey=1
}
bIN.wxXCkey=1
bIN.wxXCkey=3
oJN.wxXCkey=1
_(o6M,eHN)
}
b5M.wxXCkey=1
b5M.wxXCkey=3
o6M.wxXCkey=1
o6M.wxXCkey=3
_(r,e4M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/shopping-packet/components/product-recommend/index.wxml'] = [$gwx5_XC_28, './sub-activity-inner/shopping-packet/components/product-recommend/index.wxml'];else __wxAppCode__['sub-activity-inner/shopping-packet/components/product-recommend/index.wxml'] = $gwx5_XC_28( './sub-activity-inner/shopping-packet/components/product-recommend/index.wxml' );
	;__wxRoute = "sub-activity-inner/shopping-packet/components/product-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/shopping-packet/components/product-recommend/index.js";define("sub-activity-inner/shopping-packet/components/product-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../adapter/index.js"),r=e(require("../process-poi.js")),d=e(require("../../../../utils/mix.js")),s=e(require("../view_click.js")),n=e(require("../../../../utils/get-poi-id.js")),c=require("../../../../api/index.js"),u=o.wxAPI.navigateTo,l={externalClasses:["my-header"],properties:{logData:{type:Object,value:{}},teamId:{type:String,value:""},showHeaderTip:{type:Boolean,value:!1},activityUuid:{type:String,value:""},messageid:{type:String,value:""},isActivityFinish:{type:Boolean,value:!1},btnVisible:{type:Boolean,value:!1,observer:function(e){e&&this._lxViewClick("view",this.data.logData.goIndex.view,{message_id:this.data.messageid})}},baseInfo:{type:Object,value:{}},activityInfo:{type:Object,value:{}},apiUrl:{type:String,value:"recommondGoods"},goodsMsg:{type:Object,value:{}}},data:{poiInfo:{poiList:[],poiHasMore:!1,title:""},productInfo:{productList:[],productHasMore:!1,title:""}},ready:function(){this.getRecommondGoods(),this.productCurrentPage=1,this.poiCurrentPage=1,this.loading=!1},methods:{onDiscountClick:function(e){var i=e.detail,t=i.poiId,a=i.poiIdStr,o=i.index;this._lxViewClick("click",this.data.logData.poi.discount,{poi_id:(0,n.default)(t,a),index:o,message_id:this.data.messageid})},onShopBuyClick:function(e){var i=e.detail,t=i.poiId,a=i.poiIdStr,o=i.index;this._lxViewClick("click",this.data.logData.poi.shop,{poi_id:(0,n.default)(t,a),index:o,message_id:this.data.messageid})},reportPoiView:function(e){var i=e.currentTarget.dataset,t=i.product,a=t.poi_id,o=t.poi_id_str,r=t.sku_id,d=t.spu_id,s=i.index;this._lxViewClick("view",this.data.logData.product.view,{poi_id:(0,n.default)(a,o),sku_id:r,spu_id:d,index:s})},reportMoreBtn:function(){this._lxViewClick("view",this.data.logData.productMore.view)},onClickPoiItemClick:function(e){var i=e.detail.currentTarget.dataset,t=i.index,a=i.poi,o=a.id,r=a.poi_id_str;this._lxViewClick("click",this.data.logData.poi.card,{poi_id:(0,n.default)(o,r),index:t,message_id:this.data.messageid})},onPoiListItemShowView:function(e){var i=e.detail.currentTarget.dataset,t=i.index,a=i.poi,o=a.id,r=a.poi_id_str;this._lxViewClick("click",this.data.logData.poi.view,{poi_id:(0,n.default)(o,r),index:t,message_id:this.data.messageid})},loadMoreProduct:function(){var e=this;return a(t().mark((function i(){var a;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(e._lxViewClick("click",e.data.logData.productMore.click),!e.loading){i.next=3;break}return i.abrupt("return");case 3:return i.prev=3,e.loading=!0,i.next=7,c[e.data.apiUrl]({cache_notice:e.currCacheNotice,"page.currentPage":e.productCurrentPage+=1,display_type:1,teamId:e.data.teamId});case 7:a=i.sent,e.currCacheNotice=a.cache_notice,e.handleRecommondGoods(a.floorList),e.loading=!1,i.next=16;break;case 13:i.prev=13,i.t0=i.catch(3),e.loading=!1;case 16:case"end":return i.stop()}}),i,null,[[3,13]])})))()},onProductClick:function(e){var i=e.detail.currentTarget.dataset,t=i.index,a=i.poiid,o=i.poiIdStr,r=i.skuid,d=i.spuid;this._lxViewClick("click",this.data.logData.poiProduct.click,{index:t,poi_id:(0,n.default)(a,o),spu_id:d,sku_id:r,message_id:this.data.messageid})},loadMorePoi:function(){var e=this;return a(t().mark((function i(){var a;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(e.data.poiInfo.poiHasMore&&!e.loading){i.next=2;break}return i.abrupt("return");case 2:return i.prev=2,e.loading=!0,i.next=6,c[e.data.apiUrl]({cache_notice:e.currCacheNotice,"page.currentPage":e.poiCurrentPage+=1,display_type:0,teamId:e.data.teamId});case 6:a=i.sent,e.currCacheNotice=a.cache_notice,e.handleRecommondGoods(a.floorList),e.loading=!1,i.next=15;break;case 12:i.prev=12,i.t0=i.catch(2),e.loading=!1;case 15:case"end":return i.stop()}}),i,null,[[2,12]])})))()},onProductItemClick:function(){this._lxViewClick("click","b_waimai_t4eacm47_mc")},onProductItemShow:function(e){var i=e.detail.currentTarget.dataset,t=i.index,a=i.poiid,o=i.poiIdStr,r=i.skuid,d=i.spuid;this.data.logData.poiProduct.view&&this._lxViewClick("view",this.data.logData.poiProduct.view,{index:t,poi_id:(0,n.default)(a,o),spu_id:d,sku_id:r,message_id:this.data.messageid})},getRecommondGoods:function(){var e=this;return a(t().mark((function i(){var a,o;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!e.loading){i.next=2;break}return i.abrupt("return");case 2:if(i.prev=2,a=e.data.goodsMsg,e.loading=!0,o=null,!a||!Object.keys(a).length){i.next=11;break}o=a,console.log("========landingRecommondGoodslandingRecommondGoods"),i.next=14;break;case 11:return i.next=13,c[e.data.apiUrl]({cache_notice:e.currCacheNotice,"page.currentPage":1,teamId:e.data.teamId});case 13:o=i.sent;case 14:e.setData({isSgNewUser:o.isSgNewUser}),e.currCacheNotice=o.cache_notice,e.handleRecommondGoods(o.floorList),i.next=23;break;case 19:i.prev=19,i.t0=i.catch(2),e.loading=!1,e.triggerEvent("noData");case 23:case"end":return i.stop()}}),i,null,[[2,19]])})))()},handleRecommondGoods:function(e){var t=this;e&&e.length?e.forEach((function(e){if(1===e.floor_display_type)if(e.productList&&e.productList.length){var a=10*(t.productCurrentPage-1);e.productList.forEach((function(e,i){var o=e.poi_id,r=e.poi_id_str,d=e.spu_id,s=e.sku_id;t._lxViewClick("view",{poi_id:o,poi_id_str:r,spu_id:d,sku_id:s,index:a+i})})),t.setData({"productInfo.productList":[].concat(i(t.data.productInfo.productList),i(e.productList)),"productInfo.productHasMore":e.page&&e.page.hasMore,"productInfo.title":e.floor_Name})}else t.setData({"productInfo.productHasMore":!1});else if(0===e.floor_display_type)if(e.poiList&&e.poiList.length){e.poiList.forEach((function(e){e.productList.forEach((function(e){e.origin_price=e.price!==e.origin_price?"¥".concat(e.origin_price):"",e.price="¥".concat(e.price),e.tag_info=e.promotion_info})),e.products=[].concat(i(e.productList),i(e.productList))}));var o=t.processPoiList(e.poiList).poiList;t.setData({"poiInfo.poiList":[].concat(i(t.data.poiInfo.poiList),i(o)),"poiInfo.poiHasMore":e.page&&e.page.hasMore,"poiInfo.title":e.floor_Name})}else t.setData({"poiInfo.poiHasMore":!1})})):this.triggerEvent("noData")},goBuy:function(e){var i=e.currentTarget.dataset,t=i.scheme,a=i.poiid,o=i.poiIdStr,r=i.spuid,d=i.skuid,s=i.index;this._lxViewClick("click",this.data.logData.product.click,{poi_id:(0,n.default)(a,o),spu_id:r,sku_id:d,index:s}),u({url:t})},closeDialog:function(){this.triggerEvent("closeDialog")},goIndex:function(){this._lxViewClick("click",this.data.logData.goIndex.click,{message_id:this.data.messageid}),this.triggerEvent("goToUsePacket")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,d.default)(l,s.default,r.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/shopping-packet/components/product-recommend/index.js'});require("sub-activity-inner/shopping-packet/components/product-recommend/index.js");$gwx5_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_29 || [];
function gz$gwx5_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-container'])
Z([3,'member-wrap'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'coupon']],[3,'groupMembers']])
Z(z[2])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([[2,'>'],[[6],[[6],[[7],[3,'coupon']],[3,'groupMembers']],[3,'length']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'status']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_29=true;
var x=['./sub-activity-inner/spell-lucky/collection_award/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_29_1()
var fMN=_n('view')
_rz(z,fMN,'class',0,e,s,gg)
var hON=_n('view')
_rz(z,hON,'class',1,e,s,gg)
var cQN=_v()
_(hON,cQN)
var oRN=function(aTN,lSN,tUN,gg){
var bWN=_v()
_(tUN,bWN)
if(_oz(z,6,aTN,lSN,gg)){bWN.wxVkey=1
}
bWN.wxXCkey=1
return tUN
}
cQN.wxXCkey=2
_2z(z,4,oRN,e,s,gg,cQN,'item','index','index')
var oPN=_v()
_(hON,oPN)
if(_oz(z,7,e,s,gg)){oPN.wxVkey=1
}
oPN.wxXCkey=1
_(fMN,hON)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,8,e,s,gg)){cNN.wxVkey=1
}
cNN.wxXCkey=1
_(r,fMN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/collection_award/coupon/index.wxml'] = [$gwx5_XC_29, './sub-activity-inner/spell-lucky/collection_award/coupon/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/collection_award/coupon/index.wxml'] = $gwx5_XC_29( './sub-activity-inner/spell-lucky/collection_award/coupon/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/collection_award/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/collection_award/coupon/index.js";define("sub-activity-inner/spell-lucky/collection_award/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../adapter/index.js"),i=e(require("../../../../utils/business/errorInfoReport.js")),s=t.wxAPI.navigateTo;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{coupon:{type:Object,value:{}},index:{type:Number,value:0}},data:{hours:"",minutes:"",seconds:""},timer:null,ready:function(){this.bindShowLog()},attached:function(){this.leftTime=this.data.coupon.expireTime,this.setInitTime(),this.setTimeDcr()},methods:{_timeCheck:function(e,t){return e<10&&e>=0&&!t&&(e="0".concat(e)),e},_cancelTimeCountDown:function(){clearInterval(this.timer),this.timer=null},setInitTime:function(){var e=this.data.coupon.status;if(this.leftTime-=1,0===e&&this.leftTime){var t=this.leftTime,i=this._timeCheck(Math.floor(t/60/60)),s=this._timeCheck(Math.floor(t/60%60)),r=this._timeCheck(Math.floor(t%60));this.setData({hours:i,minutes:s,seconds:r,needTimeCal:!0})}else this._cancelTimeCountDown(),this.setData({hours:"00",minutes:"00",seconds:"00",needTimeCal:!1,isActivityEnd:this.leftTime<=0})},bindShowLog:function(){var e=this;this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".page-container").relativeToViewport().observe(".coupon-container",(function(){e.triggerEvent("couponShow",{index:e.properties.index,status:e.properties.coupon.status}),e.showObservers.disconnect()}))}catch(e){}},setTimeDcr:function(){var e=this;this.timer=setInterval((function(){e.setInitTime()}),1e3)},onClickButton:function(e){var t=e.target.dataset.info;i.default.raptorSetMetric("SGClickLookDetailBtn",1);var r=t.status,n=t.teamId,o=t.activityUuid,a=t.orderId;this.triggerEvent("couponClick",{index:this.properties.index,status:r}),3===r?(s({url:"/sub-activity/spell-lucky/exchange/index"}),i.default.raptorSetMetric("SGNaviateToSpellLuckySuccess",1)):2!==r&&1!==r||(s({url:"/sub-activity/spell-lucky/index/index?activityUuid=".concat(o,"&teamId=").concat(n,"&orderId=").concat(a)}),i.default.raptorSetMetric("SGNaviateToSpellLuckySuccess",1))}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/collection_award/coupon/index.js'});require("sub-activity-inner/spell-lucky/collection_award/coupon/index.js");$gwx5_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_30 || [];
function gz$gwx5_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'onScrollToLower'])
Z([3,'award-content'])
Z([3,'50'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[5])
Z([3,'couponClick'])
Z([3,'couponShow'])
Z([3,'coupon my-award-list-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_30=true;
var x=['./sub-activity-inner/spell-lucky/collection_award/index.wxml','../../../pages/base-template.wxml','../../../components/page-loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_30_1()
var xYN=e_[x[0]].j
var oZN=e_[x[0]].i
_ic(x[1],e_,x[0],e,s,r,gg);
_ai(oZN,x[2],e_,x[0],1,51)
var f1N=_v()
_(r,f1N)
var c2N=_oz(z,1,e,s,gg)
var h3N=_gd(x[0],c2N,e_,d_)
if(h3N){
var o4N=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
f1N.wxXCkey=3
h3N(o4N,o4N,f1N,gg)
gg.f=cur_globalf
}
else _w(c2N,x[0],1,122)
var c5N=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',2,'class',1,'lowerThreshold',2],[],e,s,gg)
var o6N=_v()
_(c5N,o6N)
var l7N=function(t9N,a8N,e0N,gg){
var oBO=_mz(z,'coupon',['bind:couponClick',9,'bind:couponShow',1,'class',2,'coupon',3,'index',4],[],t9N,a8N,gg)
_(e0N,oBO)
return e0N
}
o6N.wxXCkey=4
_2z(z,7,l7N,e,s,gg,o6N,'item','index','index')
_(r,c5N)
oZN.pop()
xYN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[2]],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/collection_award/index.wxml'] = [$gwx5_XC_30, './sub-activity-inner/spell-lucky/collection_award/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/collection_award/index.wxml'] = $gwx5_XC_30( './sub-activity-inner/spell-lucky/collection_award/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/collection_award/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/collection_award/index.js";define("sub-activity-inner/spell-lucky/collection_award/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../adapter/index.js"),s=e(require("../../../api/current-limiting-utils.js")),n=e(require("../../../utils/business/errorInfoReport.js")),o=require("../../log.js"),c=i.wxAPI.navigateTo,u=require("../../../api/analytics.js").manual_pv,d=require("../../../constants.js").URL_PREFIX,l=require("../../../utils/mix.js"),g=require("../../../api/index.js").cashMyTeams,p=require("../../../pages/base.js")({data:{pageLoading:{show:!0},loading:!0,page:{index:0,hasMore:!0},list:[]},onShareAppMessage:function(e){var t=e.target.dataset.shareinfo;n.default.raptorSetMetric("SGNYCShareMessage",1);var a=t.teamId,r=t.orderId,i=t.activityUuid,s=t.shareImage,o=t.shareText;return setTimeout((function(){c({url:"/sub-activity/spell-lucky/index/index?activityUuid=".concat(i,"&teamId=").concat(a,"&orderId=").concat(r,"&g_source=sg_412")})}),1e3),{title:o,imageUrl:s,path:"".concat(d,"/sub-activity/spell-lucky/index/index?activityUuid=").concat(i,"&teamId=").concat(a,"&orderId=").concat(r,"&g_source=sg_412")}},fixNum:function(e){return Math.floor(e/100)},couponClick:function(e){var t=e.detail,a=t.index,r=t.status;(0,o.awardLx)({type:"click",data:{btn_type:r,index:a},bid:"b_waimai_sq08bhzr_mc"})},couponShow:function(e){var t=e.detail,a=t.index,r=t.status;(0,o.awardLx)({type:"view",data:{btn_type:r,index:a},bid:"b_waimai_sq08bhzr_mv"})},onLoad:function(e){var t=(e||{}).g_source;this.g_source=t,wx.hideShareMenu(),this.loading(!1),this.getAwardList()},onShow:function(){u({c_id:"c_waimai_yewwcona",val_lab:{custom:{g_source:this.g_source||-999}}})},handleAwardList:function(e){var t=e.list,a=void 0===t?[]:t,i=e.page,s=i.hasMore,o=i.index,c=a.map((function(e){var t=e.members,a=e.couponCount,i=e.status,s=e.remainCouponCount;switch(i){case 0:e.text="已领".concat(a-s,"/").concat(a);break;case 1:case 2:e.text="未领完，红包已失效";break;case 3:e.text="已发放，去【我的账户】提现";break;default:e.text=""}if(t.length<a){var n=new Array(a-t.length).fill({});e.groupMembers=[].concat(r(t),r(n))}else e.groupMembers=t;return e}));this.setData({list:[].concat(r(this.data.list),r(c)),page:{hasMore:s,index:o}},(function(){n.default.raptorSetMetric("SGSpellLuckyCashMyTeamRenderedSuccess",1)}))},onScrollToLower:function(){this.data.page.hasMore&&!this.isLoading&&this.getAwardList()},getAwardList:function(){var e=this;return a(t().mark((function a(){var r,i,o,c,u,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.isLoading=!0,t.prev=1,r=e.data.page,i=r.index,o=r.size,t.next=5,g({page:Number(i+1),size:o});case 5:c=t.sent,n.default.raptorSetMetric("SGSpellLuckyCashMyTeamsApiSuccess",1),u=c.page,(d=c.list)&&d.length||0!==e.data.list.length?e.handleAwardList({list:d,page:u}):e.error({messageList:["您还未获取过奖励"],bgColor:"#F7F7F7",img:"no-acivity-invite",zIndex:99}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),console.log(t.t0),e.error({ok:function(){e.getAwardList()},img:"no-net",textOK:"重新加载",message:(0,s.default)(Number(t.t0.code),"您的手机网络好像不太流畅哦~")});case 15:return t.prev=15,e.isLoading=!1,t.finish(15);case 18:e.setData({pageLoading:{show:!1}});case 19:case"end":return t.stop()}}),a,null,[[1,11,15,18]])})))()}});(0,i.InitPage)(l(p));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/collection_award/index.js'});require("sub-activity-inner/spell-lucky/collection_award/index.js");$gwx5_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_31 || [];
function gz$gwx5_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-desc'])
Z([[6],[[7],[3,'activityInfo']],[3,'isJoined']])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_31=true;
var x=['./sub-activity-inner/spell-lucky/components/act-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_31_1()
var oDO=_n('view')
_rz(z,oDO,'class',0,e,s,gg)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,1,e,s,gg)){fEO.wxVkey=1
var cFO=_v()
_(fEO,cFO)
if(_oz(z,2,e,s,gg)){cFO.wxVkey=1
}
var hGO=_v()
_(fEO,hGO)
if(_oz(z,3,e,s,gg)){hGO.wxVkey=1
}
var oHO=_v()
_(fEO,oHO)
if(_oz(z,4,e,s,gg)){oHO.wxVkey=1
}
var cIO=_v()
_(fEO,cIO)
if(_oz(z,5,e,s,gg)){cIO.wxVkey=1
}
cFO.wxXCkey=1
hGO.wxXCkey=1
oHO.wxXCkey=1
cIO.wxXCkey=1
}
else{fEO.wxVkey=2
}
fEO.wxXCkey=1
_(r,oDO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/act-info/index.wxml'] = [$gwx5_XC_31, './sub-activity-inner/spell-lucky/components/act-info/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/act-info/index.wxml'] = $gwx5_XC_31( './sub-activity-inner/spell-lucky/components/act-info/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/act-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/act-info/index.js";define("sub-activity-inner/spell-lucky/components/act-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={properties:{activityInfo:{type:Object,value:{}},showJingXiMoudle:{type:Boolean,value:!1}},data:{},methods:{}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/act-info/index.js'});require("sub-activity-inner/spell-lucky/components/act-info/index.js");$gwx5_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_32 || [];
function gz$gwx5_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'activityInfo']],[3,'isJoined']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,3]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_32=true;
var x=['./sub-activity-inner/spell-lucky/components/button-action/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_32_1()
var lKO=_v()
_(r,lKO)
if(_oz(z,0,e,s,gg)){lKO.wxVkey=1
}
lKO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/button-action/index.wxml'] = [$gwx5_XC_32, './sub-activity-inner/spell-lucky/components/button-action/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/button-action/index.wxml'] = $gwx5_XC_32( './sub-activity-inner/spell-lucky/components/button-action/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/button-action/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/button-action/index.js";define("sub-activity-inner/spell-lucky/components/button-action/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=t(require("../../view_click.js")),e=t(require("../../../../utils/mix.js")),s=t(require("../../subNotice.js")),n={properties:{activityInfo:{type:Object,value:{pageStyleExp:"exp3",isJoined:!1,status:0,owner:!1,customerStartLimit:!1,customerStartDesc:"ssssssss",fissionButton:!0,couponCount:5,ongoingTeam:null,fissionPop:{gainLimit:0},shareButton:"origin_button"}}},attached:function(){this.getQuerySubNoticeInfo(),this._lxViewClick("view","b_waimai_l5wpzvel_mv",{button_status:this.getFirstButtonStatus()}),this.isShowSecondBtn()&&this._lxViewClick("view","b_waimai_zkpexllo_mv",{button_status:this.getSecondButtonStatus()})},data:{},methods:{isShowSecondBtn:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=!1;return t.isJoined&&(3===i||0===i&&!s)&&(n||e)&&(o=!0),o},getFirstButtonStatus:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=t.isJoined,u=t.shareButton,a=-999;return o&&0===i&&(a=2,"direct_button"===u&&(a=7)),o&&3===i&&(a=3,"direct_button"===u&&(a=7)),o&&1!==i&&2!==i||(n?a=4:e&&(a=s?6:5)),a},getSecondButtonStatus:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=-999;return(3===i||0===i&&!s)&&(n?o=1:e&&(o=s?3:2)),o},onTapButtonAction:function(t){var i=t.target.dataset.btnName;"firstBtn"===i&&this._lxViewClick("click","b_waimai_l5wpzvel_mc",{btn_type:2,button_status:this.getFirstButtonStatus()}),"secondBtn"===i&&this._lxViewClick("click","b_waimai_zkpexllo_mc",{btn_type:2,button_status:this.getSecondButtonStatus()}),"firstBtn"!==i||1!==this.getFirstButtonStatus()?this.triggerEvent("onTapButtonAction",t,{bubbles:!0,composed:!0}):this.showAllow()}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,e.default)(n,i.default,s.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/button-action/index.js'});require("sub-activity-inner/spell-lucky/components/button-action/index.js");$gwx5_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_33 || [];
function gz$gwx5_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z(z[0])
Z([a,[3,'suprise-coupon-wrap common-dialog-mask '],[[2,'?:'],[[7],[3,'showCartoon']],[1,'start-cartoon'],[1,'']]])
Z([[6],[[7],[3,'activityInfo']],[3,'showDynamic']])
Z([[2,'!'],[[7],[3,'showCartoon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_33=true;
var x=['./sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_33_1()
var tMO=_v()
_(r,tMO)
if(_oz(z,0,e,s,gg)){tMO.wxVkey=1
}
var eNO=_v()
_(r,eNO)
if(_oz(z,1,e,s,gg)){eNO.wxVkey=1
var bOO=_mz(z,'view-catch',['catchtouchmove',-1,'class',2],[],e,s,gg)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,3,e,s,gg)){oPO.wxVkey=1
var xQO=_v()
_(oPO,xQO)
if(_oz(z,4,e,s,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
}
oPO.wxXCkey=1
_(eNO,bOO)
}
tMO.wxXCkey=1
eNO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'] = [$gwx5_XC_33, './sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'] = $gwx5_XC_33( './sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/coupon-animation/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/coupon-animation/index.js";define("sub-activity-inner/spell-lucky/components/coupon-animation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/mix.js")),i=e(require("../../view_click.js")),o={properties:{activityInfo:{type:Object,value:{}},baseInfo:{type:Object,value:{}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},couponVo:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(e){e&&this._lxViewClick("view","b_waimai_cufe1cho_mv")}}},observers:{},data:{showCartoon:!1,show:!0,isTurn:!1},methods:{onClick:function(){this._lxViewClick("click","b_waimai_cufe1cho_mc"),this.startCartoon()},startCartoon:function(){var e=this;this.setData({isTurn:!0}),setTimeout((function(){e.setData({showCartoon:!0}),e.triggerEvent("onLoadPageInfo"),setTimeout((function(){e.setData({isShow:!1}),e.triggerEvent("onCloseCartoon")}),1e3)}),1e3)}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(o,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/coupon-animation/index.js'});require("sub-activity-inner/spell-lucky/components/coupon-animation/index.js");$gwx5_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_34 || [];
function gz$gwx5_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']])
Z([3,'goToNewUser'])
Z([a,[3,'hot-item hot-item-'],[[7],[3,'index']]])
Z(z[3][2])
Z(z[3][2])
Z([[6],[[7],[3,'item']],[3,'origin_price']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_34=true;
var x=['./sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_34_1()
var fSO=_v()
_(r,fSO)
var cTO=function(oVO,hUO,cWO,gg){
var lYO=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2],[],oVO,hUO,gg)
var aZO=_v()
_(lYO,aZO)
if(_oz(z,6,oVO,hUO,gg)){aZO.wxVkey=1
}
aZO.wxXCkey=1
_(cWO,lYO)
return cWO
}
fSO.wxXCkey=2
_2z(z,1,cTO,e,s,gg,fSO,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'] = [$gwx5_XC_34, './sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'] = $gwx5_XC_34( './sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/explosives-products-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js";define("sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../adapter/index.js"),t=require("../../../../api/analytics.js"),o=e(require("../../../../utils/get-poi-id.js")),a=i.wxAPI.navigateTo,s={properties:{getMoney:{type:Number,value:0},bigSaleInfo:{type:Object,value:{}}},attached:function(){this.dialogShowReport(),this.bindShowLog()},data:{},methods:{onCloseExplosivesDialogLook:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_x6kpyib2_mc",val_lab:{custom:{page_type:4}}}),this.onCloseExplosivesDialog()},dialogShowReport:function(){(0,t.event)({event_type:"view",val_bid:"b_waimai_0vxjbhsu_mv",val_lab:{custom:{page_type:4}}})},bindShowLog:function(){var e=this;this.showObservers=[];try{this.data.bigSaleInfo.bigSaleList.forEach((function(i,t){e.showObservers[t]=e.createIntersectionObserver(),e.showObservers[t].relativeTo(".hot-content").relativeToViewport().observe(".hot-item-".concat(t),(function(){e.reportProductView(t,i),e.showObservers[t].disconnect()}))}))}catch(e){console.error("监听模块曝光失败",e)}},reportProductClick:function(e){var i=e.currentTarget.dataset.index;if(void 0!==i){console.log("this.data.bigSaleInfo.bigSaleList",this.data.bigSaleInfo.bigSaleList,i);var a=this.data.bigSaleInfo.bigSaleList[i],s=a.poi_id,l=a.poi_id_str,n=a.spu_id,r=a.sku_id;(0,t.event)({event_type:"click",val_bid:"b_waimai_8tgscior_mc",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(s,l),spu_id:n,sku_id:r,index:i}}})}else(0,t.event)({event_type:"click",val_bid:"b_waimai_o5tjjli9_mc",val_lab:{custom:{page_type:4}}})},reportProductView:function(e,i){var a=i.poi_id,s=i.poi_id_str,l=i.spu_id,n=i.sku_id;(0,t.event)({event_type:"view",val_bid:"b_waimai_8tgscior_mv",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(a,s),spu_id:l,sku_id:n,index:e}}})},goToNewUser:function(e){this.onCloseExplosivesDialog(),this.reportProductClick(e),a({url:"/sub-activity/new-comer/index?source_id=1020"})},onCloseExplosivesDialogBtn:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_8dw67de0_mc",val_lab:{custom:{page_type:4}}}),this.onCloseExplosivesDialog()},onCloseExplosivesDialog:function(){this.triggerEvent("onCloseExplosivesDialog")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(s);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js'});require("sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js");$gwx5_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_35 || [];
function gz$gwx5_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[[2,'>='],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,1]]])
Z([3,'products-content'])
Z([[2,'==='],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,1]])
Z([3,'goToNewUser'])
Z([3,'one-product product-0'])
Z([1,0])
Z([[6],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[1,0]],[3,'origin_price']])
Z([[2,'==='],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,2]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']])
Z([[6],[[7],[3,'item']],[3,'sku_id']])
Z(z[3])
Z([a,[3,'product-item-2 product-'],[[7],[3,'index']]])
Z(z[13][2])
Z([[6],[[7],[3,'item']],[3,'origin_price']])
Z([[2,'==='],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,3]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[3])
Z([a,[3,'product-item-3 product-'],z[13][2]])
Z(z[13][2])
Z(z[15])
Z([[2,'>'],[[6],[[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,3]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[3])
Z([a,[3,'product-item-4 product-'],z[13][2]])
Z(z[13][2])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_35=true;
var x=['./sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_35_1()
var e2O=_v()
_(r,e2O)
if(_oz(z,0,e,s,gg)){e2O.wxVkey=1
var b3O=_n('view')
_rz(z,b3O,'class',1,e,s,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,2,e,s,gg)){o4O.wxVkey=1
var c8O=_mz(z,'view',['bind:tap',3,'class',1,'data-index',2],[],e,s,gg)
var h9O=_v()
_(c8O,h9O)
if(_oz(z,6,e,s,gg)){h9O.wxVkey=1
}
h9O.wxXCkey=1
_(o4O,c8O)
}
var x5O=_v()
_(b3O,x5O)
if(_oz(z,7,e,s,gg)){x5O.wxVkey=1
var o0O=_v()
_(x5O,o0O)
var cAP=function(lCP,oBP,aDP,gg){
var eFP=_mz(z,'view',['bind:tap',12,'class',1,'data-index',2],[],lCP,oBP,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,15,lCP,oBP,gg)){bGP.wxVkey=1
}
bGP.wxXCkey=1
_(aDP,eFP)
return aDP
}
o0O.wxXCkey=2
_2z(z,10,cAP,e,s,gg,o0O,'item','index','{{item.sku_id}}')
}
var o6O=_v()
_(b3O,o6O)
if(_oz(z,16,e,s,gg)){o6O.wxVkey=1
var oHP=_v()
_(o6O,oHP)
var xIP=function(fKP,oJP,cLP,gg){
var oNP=_mz(z,'view',['bind:tap',21,'class',1,'data-index',2],[],fKP,oJP,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,24,fKP,oJP,gg)){cOP.wxVkey=1
}
cOP.wxXCkey=1
_(cLP,oNP)
return cLP
}
oHP.wxXCkey=2
_2z(z,19,xIP,e,s,gg,oHP,'item','index','{{item.sku_id}}')
}
var f7O=_v()
_(b3O,f7O)
if(_oz(z,25,e,s,gg)){f7O.wxVkey=1
var oPP=_v()
_(f7O,oPP)
var lQP=function(tSP,aRP,eTP,gg){
var oVP=_mz(z,'view',['bind:tap',30,'class',1,'data-index',2],[],tSP,aRP,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,33,tSP,aRP,gg)){xWP.wxVkey=1
}
xWP.wxXCkey=1
_(eTP,oVP)
return eTP
}
oPP.wxXCkey=2
_2z(z,28,lQP,e,s,gg,oPP,'item','index','{{item.sku_id}}')
}
o4O.wxXCkey=1
x5O.wxXCkey=1
o6O.wxXCkey=1
f7O.wxXCkey=1
_(e2O,b3O)
}
e2O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.wxml'] = [$gwx5_XC_35, './sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.wxml'] = $gwx5_XC_35( './sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/explosives-products-pannel/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.js";define("sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../adapter/index.js"),i=require("../../../../api/analytics.js"),o=e(require("../../../../utils/get-poi-id.js")),r=t.wxAPI.navigateTo,a={properties:{bigSaleInfo:{type:Object,value:{}},teamId:{type:String,value:""}},attached:function(){this.countTime(),this.recordCurrTime(),this.bindShowLog()},data:{countNum:{hours:0,minutes:0,seconds:0}},methods:{reportProductClick:function(e){var t=e.currentTarget.dataset.index,r=this.data.bigSaleInfo.bigSaleList[t],a=r.poi_id,n=r.poi_id_str,s=r.spu_id,u=r.sku_id;(0,i.event)({event_type:"click",val_bid:"b_waimai_2f2lw1ka_mc",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(a,n),spu_id:s,sku_id:u,index:t}}})},reportProductView:function(e,t){var r=t.poi_id,a=t.poi_id_str,n=t.spu_id,s=t.sku_id;(0,i.event)({event_type:"view",val_bid:"b_waimai_2f2lw1ka_mv",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(r,a),spu_id:n,sku_id:s,index:e}}})},bindShowLog:function(){var e=this;this.showObservers=[];try{this.data.bigSaleInfo.bigSaleList.forEach((function(t,i){e.showObservers[i]=e.createIntersectionObserver(),e.showObservers[i].relativeTo(".products-content").relativeToViewport().observe(".product-".concat(i),(function(){e.reportProductView(i,t),e.showObservers[i].disconnect()}))}))}catch(e){console.error("监听模块曝光失败",e)}},recordCurrTime:function(){var e=this.data.teamId,i=t.Storage.getStorageSync("PINGSHOUQI_TIME_12")||[],o=[],r=!1;i.forEach((function(t){(Date.now()-t.time)/1e3<43200&&o.push(t),t.teamId===e&&(r=!0)})),r||o.push({teamId:e,time:Date.now()}),t.Storage.setStorage("PINGSHOUQI_TIME_12",o)},getTeamTime:function(){var e=this;return(t.Storage.getStorageSync("PINGSHOUQI_TIME_12")||[]).filter((function(t){return t.teamId===e.data.teamId}))[0]},countTime:function(){var e=Date.now(),t=(e-(this.getTeamTime()&&this.getTeamTime().time||e))/1e3,i=43200-t>0?43200-t:43200;this.countTimeTool(i)},countTimeTool:function(e){var t=this,i=Math.floor(e/3600),o=Math.floor(e%3600/60),r=Math.floor(e%3600%60);this.setData({countNum:{hours:i,minutes:o,seconds:r}}),e-1e3>=0&&setTimeout((function(){t.countTimeTool(e-1)}),1e3)},goToNewUser:function(e){this.reportProductClick(e),r({url:"/sub-activity/new-comer/index?source_id=1021"})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(a);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.js'});require("sub-activity-inner/spell-lucky/components/explosives-products-pannel/index.js");$gwx5_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_36 || [];
function gz$gwx5_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'countdown'])
Z([[7],[3,'countDownTxt']])
Z([[7],[3,'isShow']])
Z([3,'suprise-coupon-wrap common-dialog-mask'])
Z([3,'onClosePop'])
Z(z[2])
Z([[8],'countDownTxt',[[7],[3,'countDownTxt']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_36=true;
var x=['./sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
d_[x[0]]["countdown"]=function(e,s,r,gg){
var z=gz$gwx5_XC_36_1()
var b=x[0]+':countdown'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_36_1()
var fYP=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cZP=_v()
_(r,cZP)
if(_oz(z,2,e,s,gg)){cZP.wxVkey=1
var h1P=_mz(z,'view-catch',['catchtouchmove',-1,'class',3],[],e,s,gg)
var o2P=_mz(z,'common-dialog',['bind:closeDialog',4,'show',1],[],e,s,gg)
var c3P=_v()
_(o2P,c3P)
var o4P=_oz(z,7,e,s,gg)
var l5P=_gd(x[0],o4P,e_,d_)
if(l5P){
var a6P=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
c3P.wxXCkey=3
l5P(a6P,a6P,c3P,gg)
gg.f=cur_globalf
}
else _w(o4P,x[0],1,1207)
_(h1P,o2P)
_(cZP,h1P)
}
cZP.wxXCkey=1
cZP.wxXCkey=3
fYP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml'] = [$gwx5_XC_36, './sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml'] = $gwx5_XC_36( './sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.js";define("sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/coupon-countdown.js")),i=e(require("../../view_click.js")),s=e(require("../../../../utils/mix.js")),o=e(require("../../../../pages/component_base_mix.js")),a=new t.default,n={properties:{isShow:{type:Boolean,value:!1,observer:function(e){e&&this.lxViewClickReport("view","b_waimai_0vxjbhsu_mv")}},fissionPop:{type:Object,value:{buttonName:"",desc:"",exp:"",gainLimit:0,giftDesc:0,icon:"",title:""}},type:{type:String}},pageLifetimes:{show:function(){if(this.shareTimeStart){var e=Math.floor((new Date).valueOf()/1e3)-this.shareTimeStart;this.shareTimeStart=null,console.log(e,"shareTime"),isNaN(e)||(e>=2?this.toast({message:"分享成功，点击分享链接即可领取红包"}):this.toast({message:"需要分享给好友一起领取～"}))}}},data:{countDownTxt:null},attached:function(){var e=this;a.startCountDown(this.properties.fissionPop.giftDesc,(function(t){var i=t.countDownTxt;e.setData({countDownTxt:i})}))},detached:function(){a._cancelTimeCountDown()},methods:{onClosePop:function(){this.lxViewClickReport("click","b_waimai_8dw67de0_mc"),this.triggerEvent("closeFissionPopDynamic")},onShareBtnClick:function(){this.shareTimeStart=Math.floor((new Date).valueOf()/1e3),this.lxViewClickReport("click","b_waimai_o5tjjli9_mc")},lxViewClickReport:function(e,t){this._lxViewClick(e,t,{page_type:2,i_source:"share"===this.properties.type?"click_share":"click_button_share",task_id:this.properties.fissionPop.shareInfo&&this.properties.fissionPop.shareInfo.shareUrlKey})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,s.default)(n,i.default,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.js'});require("sub-activity-inner/spell-lucky/components/fission-pop-dynamic/index.js");$gwx5_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_37 || [];
function gz$gwx5_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'countdown'])
Z([[7],[3,'countDownTxt']])
Z([[7],[3,'isShow']])
Z([3,'suprise-coupon-wrap common-dialog-mask'])
Z([3,'onClosePop'])
Z(z[2])
Z([[8],'countDownTxt',[[7],[3,'countDownTxt']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_37=true;
var x=['./sub-activity-inner/spell-lucky/components/fission-pop/index.wxml'];d_[x[0]]={}
d_[x[0]]["countdown"]=function(e,s,r,gg){
var z=gz$gwx5_XC_37_1()
var b=x[0]+':countdown'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/spell-lucky/components/fission-pop/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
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
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_37_1()
var e8P=_v()
_(r,e8P)
if(_oz(z,2,e,s,gg)){e8P.wxVkey=1
var b9P=_mz(z,'view-catch',['catchtouchmove',-1,'class',3],[],e,s,gg)
var o0P=_mz(z,'common-dialog',['bind:closeDialog',4,'show',1],[],e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
var oBQ=_oz(z,7,e,s,gg)
var fCQ=_gd(x[0],oBQ,e_,d_)
if(fCQ){
var cDQ=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xAQ.wxXCkey=3
fCQ(cDQ,cDQ,xAQ,gg)
gg.f=cur_globalf
}
else _w(oBQ,x[0],1,1722)
_(b9P,o0P)
_(e8P,b9P)
}
e8P.wxXCkey=1
e8P.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop/index.wxml'] = [$gwx5_XC_37, './sub-activity-inner/spell-lucky/components/fission-pop/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/fission-pop/index.wxml'] = $gwx5_XC_37( './sub-activity-inner/spell-lucky/components/fission-pop/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/fission-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/fission-pop/index.js";define("sub-activity-inner/spell-lucky/components/fission-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=i(require("../../../../utils/coupon-countdown.js")),t=i(require("../../view_click.js")),o=i(require("../../../../utils/mix.js")),n=new e.default,s={properties:{isShow:{type:Boolean,value:!1,observer:function(i){i&&this.lxViewClickReport("view","b_waimai_0vxjbhsu_mv")}},activityInfo:{type:Object,value:{isJoined:!1,joinReturnText:"领取失败",amount:100,fissionPop:{buttonName:"",desc:"",exp:"",gainLimit:0,giftDesc:0,icon:"",title:""}}}},data:{countDownTxt:null},attached:function(){var i=this;n.startCountDown(this.properties.activityInfo.fissionPop.giftDesc,(function(e){var t=e.countDownTxt;i.setData({countDownTxt:t})}))},detached:function(){n._cancelTimeCountDown()},methods:{topClose:function(){this.lxViewClickReport("click","b_waimai_x6kpyib2_mc"),this.triggerEvent("closeFissionPop")},onClosePop:function(){this.lxViewClickReport("click","b_waimai_8dw67de0_mc"),this.triggerEvent("closeFissionPop")},onShareBtnClick:function(){this.lxViewClickReport("click","b_waimai_o5tjjli9_mc")},lxViewClickReport:function(i,e){var t=((this.properties.activityInfo||{}).fissionPop||{}).teamId;this._lxViewClick(i,e,{page_type:2,i_source:"auto_share",task_id:t||-999})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,o.default)(s,t.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/fission-pop/index.js'});require("sub-activity-inner/spell-lucky/components/fission-pop/index.js");$gwx5_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_38 || [];
function gz$gwx5_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_38=true;
var x=['./sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_38_1()
var oFQ=_v()
_(r,oFQ)
if(_oz(z,0,e,s,gg)){oFQ.wxVkey=1
}
oFQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'] = [$gwx5_XC_38, './sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'] = $gwx5_XC_38( './sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/guide-share-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/guide-share-pop/index.js";define("sub-activity-inner/spell-lucky/components/guide-share-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../log.js"),i=e(require("../../../../utils/mix.js")),o=e(require("../../subNotice.js")),a={properties:{isShow:{type:Boolean,value:!1},activityInfo:{type:Object,value:{totalAmount:0,couponCount:0,remainCouponCount:0,guideSharePop:{buttonName:"",desc:"",icon:"",title:"",popIcon:null}}}},attached:function(){this.getQuerySubNoticeInfo(),(0,t.awardLx)({type:"view",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_sve8o7ao_mv"})},methods:{onClosePop:function(){(0,t.awardLx)({type:"click",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_kbgk234r_mc"}),this.triggerEvent("closeGuideSharePop")},onShareClick:function(){this.showAllow(),(0,t.awardLx)({type:"click",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_sve8o7ao_mc"})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(a,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/guide-share-pop/index.js'});require("sub-activity-inner/spell-lucky/components/guide-share-pop/index.js");$gwx5_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_39 || [];
function gz$gwx5_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'cash']],[1,'coupon-wrap cash-coupon'],[1,'coupon-wrap normal-coupon']]])
Z([[2,'==='],[[7],[3,'type']],[1,'cash']])
Z([[2,'==='],[[7],[3,'type']],[1,'coupon']])
Z([3,'coupon-mid'])
Z(z[1])
Z([[6],[[7],[3,'couponVo']],[3,'etime']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_39=true;
var x=['./sub-activity-inner/spell-lucky/components/money-out/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_39_1()
var oHQ=_n('view')
_rz(z,oHQ,'class',0,e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,1,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,2,e,s,gg)){aJQ.wxVkey=1
}
var tKQ=_n('view')
_rz(z,tKQ,'class',3,e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,4,e,s,gg)){eLQ.wxVkey=1
}
else{eLQ.wxVkey=2
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,5,e,s,gg)){bMQ.wxVkey=1
}
bMQ.wxXCkey=1
}
eLQ.wxXCkey=1
_(oHQ,tKQ)
lIQ.wxXCkey=1
aJQ.wxXCkey=1
_(r,oHQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/money-out/index.wxml'] = [$gwx5_XC_39, './sub-activity-inner/spell-lucky/components/money-out/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/money-out/index.wxml'] = $gwx5_XC_39( './sub-activity-inner/spell-lucky/components/money-out/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/money-out/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/money-out/index.js";define("sub-activity-inner/spell-lucky/components/money-out/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={properties:{couponVo:{type:Object,value:{}},type:{type:String,value:""}},data:{},methods:{onClickMoney:function(){this.triggerEvent("cash"===this.data.type?"onClickCash":"onClickExg")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/money-out/index.js'});require("sub-activity-inner/spell-lucky/components/money-out/index.js");$gwx5_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_40 || [];
function gz$gwx5_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityOnTest']])
Z([a,[3,'container '],[[2,'?:'],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_pop']],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_direct']]],[[7],[3,'isShowHotProductPannel']]],[1,'show-hot-product-panel'],[1,'']]])
Z([[2,'&&'],[[7],[3,'showJingXiMoudle']],[[6],[[7],[3,'supriseText']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'activityInfo']],[[6],[[7],[3,'activityInfo']],[3,'couponVO']]])
Z([3,'clickUseNow'])
Z([3,'hideCoupon'])
Z([[6],[[7],[3,'activityInfo']],[3,'couponVO']])
Z([1,0])
Z([[7],[3,'supriseCouponTime']])
Z([3,'small'])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_pop']],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_direct']]],[[7],[3,'isShowHotProductPannel']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newOldUser']],[1,1]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_pop']],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_direct']]]],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']]],[[6],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']],[3,'bigSaleList']]],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']]])
Z([[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']])
Z([[6],[[7],[3,'activityInfo']],[3,'teamId']])
Z([3,'closeDialog'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_40=true;
var x=['./sub-activity-inner/spell-lucky/components/packet-header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_40_1()
var xOQ=_v()
_(r,xOQ)
if(_oz(z,0,e,s,gg)){xOQ.wxVkey=1
}
else{xOQ.wxVkey=2
var oPQ=_n('view')
_rz(z,oPQ,'class',1,e,s,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,2,e,s,gg)){fQQ.wxVkey=1
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,3,e,s,gg)){hSQ.wxVkey=1
var oTQ=_mz(z,'red-coupon',['bind:clickUseNow',4,'bind:hideCoupon',1,'coupon',2,'status',3,'supriseCouponTime',4,'type',5],[],e,s,gg)
_(hSQ,oTQ)
}
hSQ.wxXCkey=1
hSQ.wxXCkey=3
}
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,10,e,s,gg)){cRQ.wxVkey=1
var cUQ=_v()
_(cRQ,cUQ)
if(_oz(z,11,e,s,gg)){cUQ.wxVkey=1
var oVQ=_mz(z,'explosives-products-pannel',['bigSaleInfo',12,'teamId',1],[],e,s,gg)
_(cUQ,oVQ)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
}
fQQ.wxXCkey=1
fQQ.wxXCkey=3
cRQ.wxXCkey=1
cRQ.wxXCkey=3
_(xOQ,oPQ)
}
var lWQ=_mz(z,'common-dialog',['bind:closeDialog',14,'show',1],[],e,s,gg)
_(r,lWQ)
xOQ.wxXCkey=1
xOQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/packet-header/index.wxml'] = [$gwx5_XC_40, './sub-activity-inner/spell-lucky/components/packet-header/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/packet-header/index.wxml'] = $gwx5_XC_40( './sub-activity-inner/spell-lucky/components/packet-header/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/packet-header/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/packet-header/index.js";define("sub-activity-inner/spell-lucky/components/packet-header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../adapter/index.js"),t=e(require("../../../../utils/business/errorInfoReport.js")),o=e(require("../../../../utils/mix.js")),a=e(require("../../view_click.js")),c=i.wxAPI.navigateTo,n={properties:{baseInfo:{type:Object,value:{}},showJingXiMoudle:{type:Boolean,value:!1},activityInfo:{type:Object,value:{},observer:function(e){if(e&&e.surprisedText){var i=e.surprisedText.split("#");this.setData({supriseText:i})}}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},isShowHotProductPannel:{type:Boolean,value:!1},supriseCouponTime:{type:Object,value:{}},gSource:{type:String,value:""},activityOnTest:{type:Boolean,value:!1}},data:{show:!1,supriseText:[]},ready:function(){this.report()},methods:{report:function(){this._lxViewClick("view","b_waimai_m7fgwg9z_mv"),this._lxViewClick("view","b_waimai_ztqy6ec0_mv")},openDialog:function(){this._lxViewClick("click","b_waimai_m7fgwg9z_mc"),this.setData({show:!0})},closeDialog:function(){this.setData({show:!1})},openCollectionAward:function(){t.default.raptorSetMetric("SGClickOpenCollectionAwardBtn",1,{activityUuid:this.properties.activityUuid}),c({url:"/sub-activity/spell-lucky/collection_award/index?g_source=".concat(this.data.gSource)}),t.default.raptorSetMetric("SGNavigatetoLuckyCollectionAwardPageSuccess",1,{activityUuid:this.properties.activityUuid})},clickUseNow:function(){this._lxViewClick("click","b_waimai_wcqps6e5_mc",{page_type:"origin"===this.data.activityInfo.newUserStyle?1:2});var e=this.data,i=e.activityInfo,t=i.teamId,o=i.couponVO,a=o.couponConfigId,n=o.urlKey,r=o.couponViewId,s=e.activityUuid,u=e.messageid,l=decodeURIComponent(JSON.stringify({couponConfigId:a,urlKey:n,couponViewId:r}));c({url:"/sub-activity/new-landing/index?teamId=".concat(t,"&activityUuid=").concat(s,"&messageid=").concat(u,"&from=1&coupon=").concat(l)})},hideCoupon:function(){this.triggerEvent("hideJingXiMoudle")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,o.default)(n,a.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/packet-header/index.js'});require("sub-activity-inner/spell-lucky/components/packet-header/index.js");$gwx5_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_41 || [];
function gz$gwx5_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityOnTest']])
Z([3,'packet-main-wraper'])
Z([[6],[[7],[3,'activityInfo']],[3,'isJoined']])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,0]],[[7],[3,'countDownTxt']]],[[7],[3,'isShowCount']]])
Z([[7],[3,'activityInfo']])
Z([[7],[3,'showJingXiMoudle']])
Z(z[5])
Z([3,'onTapButtonAction'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'groupMembers']])
Z(z[9])
Z([3,'join-item'])
Z([[6],[[7],[3,'item']],[3,'amount']])
Z(z[14])
Z([3,'member-icon'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'amount']],[[6],[[7],[3,'item']],[3,'optimum']]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,3]]])
Z([[6],[[7],[3,'item']],[3,'owner']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_41=true;
var x=['./sub-activity-inner/spell-lucky/components/packet-main/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_41_1()
var tYQ=_v()
_(r,tYQ)
if(_oz(z,0,e,s,gg)){tYQ.wxVkey=1
}
else{tYQ.wxVkey=2
var eZQ=_n('view')
_rz(z,eZQ,'class',1,e,s,gg)
var b1Q=_v()
_(eZQ,b1Q)
if(_oz(z,2,e,s,gg)){b1Q.wxVkey=1
var x3Q=_v()
_(b1Q,x3Q)
if(_oz(z,3,e,s,gg)){x3Q.wxVkey=1
}
x3Q.wxXCkey=1
}
else{b1Q.wxVkey=2
}
var o2Q=_v()
_(eZQ,o2Q)
if(_oz(z,4,e,s,gg)){o2Q.wxVkey=1
}
var o4Q=_mz(z,'act-info',['activityInfo',5,'showJingXiMoudle',1],[],e,s,gg)
_(eZQ,o4Q)
var f5Q=_mz(z,'button-action',['activityInfo',7,'bind:onTapButtonAction',1],[],e,s,gg)
_(eZQ,f5Q)
var c6Q=_v()
_(eZQ,c6Q)
var h7Q=function(c9Q,o8Q,o0Q,gg){
var aBR=_n('view')
_rz(z,aBR,'class',13,c9Q,o8Q,gg)
var tCR=_v()
_(aBR,tCR)
if(_oz(z,14,c9Q,o8Q,gg)){tCR.wxVkey=1
}
var eDR=_v()
_(aBR,eDR)
if(_oz(z,15,c9Q,o8Q,gg)){eDR.wxVkey=1
var bER=_n('view')
_rz(z,bER,'class',16,c9Q,o8Q,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,17,c9Q,o8Q,gg)){oFR.wxVkey=1
}
var xGR=_v()
_(bER,xGR)
if(_oz(z,18,c9Q,o8Q,gg)){xGR.wxVkey=1
}
oFR.wxXCkey=1
xGR.wxXCkey=1
_(eDR,bER)
}
else{eDR.wxVkey=2
}
tCR.wxXCkey=1
eDR.wxXCkey=1
_(o0Q,aBR)
return o0Q
}
c6Q.wxXCkey=2
_2z(z,11,h7Q,e,s,gg,c6Q,'item','index','index')
b1Q.wxXCkey=1
o2Q.wxXCkey=1
_(tYQ,eZQ)
}
tYQ.wxXCkey=1
tYQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/packet-main/index.wxml'] = [$gwx5_XC_41, './sub-activity-inner/spell-lucky/components/packet-main/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/packet-main/index.wxml'] = $gwx5_XC_41( './sub-activity-inner/spell-lucky/components/packet-main/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/packet-main/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/packet-main/index.js";define("sub-activity-inner/spell-lucky/components/packet-main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=e(require("../../../../utils/mix.js")),a=e(require("../../view_click.js")),o=e(require("../../subNotice.js")),r=e(require("../../../../utils/coupon-countdown.js")),u=require("../../../../adapter/index.js"),s=e(require("../../../../utils/business/errorInfoReport.js")),c=u.wxAPI.navigateTo,l=new r.default,p={properties:{activityInfo:{type:Object,value:{},observer:function(){this.handleData()}},baseInfo:{type:Object,value:{}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},activityOnTest:{type:Boolean,value:!1}},observers:{"activityInfo.expireTime":function(e){var t=this;e&&l.startCountDown(e,(function(e){t.onChangeCount(e)}))}},data:{countDownUnit:"",countDownTxt:"",isShowCount:!0,teamStatus:"",groupMembers:[]},ready:function(){this.properties.activityOnTest||(this.getQuerySubNoticeInfo(),this.report())},methods:{openCashOut:function(){s.default.raptorSetMetric("SGClickSPellLuckyOpenCaseOutBtn",1,{activityUuid:this.properties.activityUuid}),this._lxViewClick("click","b_waimai_ztqy6ec0_mc"),c({url:"/sub-activity/spell-lucky/exchange/index"}),s.default.raptorSetMetric("SGNavigeteToSpellLuckyExchangePageSuccess",1,{activityUuid:this.properties.activityUuid})},report:function(){this.data.activityInfo.couponVO&&this._lxViewClick("view","b_waimai_wcqps6e5_mv",{page_type:"origin"===this.data.activityInfo.newUserStyle?1:2})},inviteClick:function(){this.showAllow(),this._lxViewClick("click","b_waimai_l5wpzvel_mc",{btn_type:1})},handleData:function(){var e=this.data.activityInfo.couponCount,n=this.data.activityInfo.members,a=void 0===n?[]:n,o={};if(a.length<e){var r=new Array(e-a.length).fill({});o.groupMembers=[].concat(i(a),i(r))}else o.groupMembers=a;this.setData(t({},o))},onChangeCount:function(e){var t=e.countDownTxt,i=e.isShowCount,n=e.countDownUnit;this.setData({countDownTxt:t,isShowCount:i,countDownUnit:n}),i||this.triggerEvent("reload")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,n.default)(p,a.default,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/packet-main/index.js'});require("sub-activity-inner/spell-lucky/components/packet-main/index.js");$gwx5_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_42 || [];
function gz$gwx5_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_42=true;
var x=['./sub-activity-inner/spell-lucky/components/red-packet-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_42_1()
var fIR=_v()
_(r,fIR)
if(_oz(z,0,e,s,gg)){fIR.wxVkey=1
}
fIR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/red-packet-float/index.wxml'] = [$gwx5_XC_42, './sub-activity-inner/spell-lucky/components/red-packet-float/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/red-packet-float/index.wxml'] = $gwx5_XC_42( './sub-activity-inner/spell-lucky/components/red-packet-float/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/red-packet-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/red-packet-float/index.js";define("sub-activity-inner/spell-lucky/components/red-packet-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../api/analytics.js").event,e={properties:{imgUrl:{type:String,value:""},type:{type:String,value:""}},attached:function(){this.lxReport("view","b_waimai_p0knly6f_mv")},methods:{onClickCouponDialog:function(){this.lxReport("click","b_waimai_p0knly6f_mc"),this.triggerEvent("onClickCouponDialog",this.data.type)},lxReport:function(e,i){t({event_type:e,val_bid:i,val_lab:{custom:{type:this.data.type}}})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/red-packet-float/index.js'});require("sub-activity-inner/spell-lucky/components/red-packet-float/index.js");$gwx5_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_43 || [];
function gz$gwx5_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_43=true;
var x=['./sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'] = [$gwx5_XC_43, './sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'] = $gwx5_XC_43( './sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/resource-niche-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js";define("sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../adapter/index.js"),t=e(require("../../view_click.js")),r=e(require("../../../../utils/mix.js")),o=i.wxAPI.navigateTo,a={properties:{resourceNiche:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(e){e&&this._lxViewClick("view","b_waimai_0vxjbhsu_mv",{page_type:5})}}},methods:{onCloseResourceNicheDialog:function(){this._lxViewClick("click","b_waimai_8dw67de0_mc",{page_type:5}),this.triggerEvent("onCloseResourceNicheDialog")},onClickPop:function(){this._lxViewClick("click","b_waimai_o5tjjli9_mc",{page_type:5});var e=this.data.resourceNiche.url;/http/.test(e||"")?o({url:"/pages/web-view/web-view?webviewUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1}):o({url:e})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,r.default)(a,t.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js'});require("sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js");$gwx5_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_44 || [];
function gz$gwx5_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClosePopup'])
Z([3,'rule-popup'])
Z([1,'height: 1098rpx'])
Z([1,true])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,0]])
Z([[7],[3,'noData']])
Z([3,'onScrollToLower'])
Z([3,'coin-content'])
Z([3,'50'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'recordList']])
Z(z[9])
Z([3,'coin-list-item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_44=true;
var x=['./sub-activity-inner/spell-lucky/components/rule-popup/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_44_1()
var oLR=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cMR=_mz(z,'popup',['catchtouchmove',-1,'bind:onClose',0,'class',1,'popStyle',1,'show',2],[],e,s,gg)
var oNR=_n('view')
_rz(z,oNR,'hidden',4,e,s,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,5,e,s,gg)){lOR.wxVkey=1
}
else{lOR.wxVkey=2
var aPR=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',6,'class',1,'lowerThreshold',2],[],e,s,gg)
var tQR=_v()
_(aPR,tQR)
var eRR=function(oTR,bSR,xUR,gg){
var fWR=_n('view')
_rz(z,fWR,'class',13,oTR,bSR,gg)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,14,oTR,bSR,gg)){cXR.wxVkey=1
}
var hYR=_v()
_(fWR,hYR)
if(_oz(z,15,oTR,bSR,gg)){hYR.wxVkey=1
}
cXR.wxXCkey=1
hYR.wxXCkey=1
_(xUR,fWR)
return xUR
}
tQR.wxXCkey=2
_2z(z,11,eRR,e,s,gg,tQR,'item','index','index')
_(lOR,aPR)
}
lOR.wxXCkey=1
_(cMR,oNR)
_(r,cMR)
oLR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'] = [$gwx5_XC_44, './sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'] = $gwx5_XC_44( './sub-activity-inner/spell-lucky/components/rule-popup/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/rule-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/rule-popup/index.js";define("sub-activity-inner/spell-lucky/components/rule-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../utils/format-time.js"),n=require("../../../../api/index.js").getCoinRecord;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{defaultTabIndex:{type:Number,value:0,observer:function(e){this.setData({actTabIndex:e})}},ruleText:{type:String,value:""}},data:{size:10,curPage:1,hasMore:!0,loading:!1,recordList:[],actTabIndex:0,noData:!1},ready:function(){this.getCoinList()},methods:{getCoinList:function(){var s=this;return a(e().mark((function a(){var i,o,u,c,g,l,d,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=s.data,o=i.curPage,u=i.size,c=i.recordList,s.isLoading=!0,e.prev=2,e.next=5,n({page:o,size:u});case 5:if(g=e.sent,s.isLoading=!1,d=(l=g||{}).page,p=void 0===d?{}:d,(h=l.list)&&!(h.length<=0)){e.next=11;break}return s.setData({noData:1===o}),e.abrupt("return");case 11:o*u>=p.total&&s.setData({hasMore:!1}),h.forEach((function(e){e.getTime=r(e.getTime,"yyyy.MM.dd")})),s.setData({recordList:[].concat(t(c),t(h))}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(2),1===o&&s.setData({noData:!0}),s.setData({"toast.show":!0,"toast.message":e.t0.msg});case 20:case"end":return e.stop()}}),a,null,[[2,16]])})))()},onScrollToLower:function(){var e=this.data,t=e.hasMore,a=e.curPage;t&&!this.isLoading&&(this.setData({curPage:a+1}),this.getCoinList())},onClickRuleTab:function(e){var t=e.currentTarget.dataset.index;this.setData({actTabIndex:t})},onClosePopup:function(){this.triggerEvent("onClosePopup")},onCloseText:function(){this.triggerEvent("onCloseText")}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/rule-popup/index.js'});require("sub-activity-inner/spell-lucky/components/rule-popup/index.js");$gwx5_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_45 || [];
function gz$gwx5_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'supriseCouponTime']],[3,'countDownTxt']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_45=true;
var x=['./sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_45_1()
var c1R=_v()
_(r,c1R)
if(_oz(z,0,e,s,gg)){c1R.wxVkey=1
}
c1R.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.wxml'] = [$gwx5_XC_45, './sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.wxml'] = $gwx5_XC_45( './sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.js";define("sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../view_click.js")),t=e(require("../../../../utils/mix.js")),o={properties:{coupon:{type:Object,value:{}},supriseCouponTime:{type:Object,value:{}}},data:{},attached:function(){this._lxViewClick("view","b_waimai_0vxjbhsu_mv",{page_type:3})},methods:{onClickCouponDialogUse:function(){this._lxViewClick("click","b_waimai_o5tjjli9_mc",{page_type:3}),this.triggerEvent("onClickCouponDialogUse")},onClickCouponDialogClose:function(){this._lxViewClick("click","b_waimai_8dw67de0_mc",{page_type:3}),this.triggerEvent("onClickCouponDialogClose")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(o,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.js'});require("sub-activity-inner/spell-lucky/components/suprise-coupon-dialog/index.js");$gwx5_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_46 || [];
function gz$gwx5_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCoupon']])
Z([3,'suprise-coupon-wrap'])
Z([3,'closeDialog'])
Z(z[0])
Z([[7],[3,'isShowCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_46=true;
var x=['./sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_46_1()
var l3R=_v()
_(r,l3R)
if(_oz(z,0,e,s,gg)){l3R.wxVkey=1
var a4R=_mz(z,'view-catch',['catchtouchmove',-1,'class',1],[],e,s,gg)
var t5R=_mz(z,'common-dialog',['bind:closeDialog',2,'show',1],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,4,e,s,gg)){e6R.wxVkey=1
}
e6R.wxXCkey=1
_(a4R,t5R)
_(l3R,a4R)
}
l3R.wxXCkey=1
l3R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'] = [$gwx5_XC_46, './sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'] = $gwx5_XC_46( './sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/surprised-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/surprised-coupon/index.js";define("sub-activity-inner/spell-lucky/components/surprised-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../adapter/index.js"),i=t(require("../../../../utils/mix.js")),o=t(require("../../view_click.js")),n=new(t(require("../../../../utils/coupon-countdown.js")).default),a=e.wxAPI.navigateTo,s={properties:{activityInfo:{type:Object,value:{},observer:function(t){if(t&&t.surprisedText){var e=t.surprisedText.split("#");this.setData({supriseText:e})}}},baseInfo:{type:Object,value:{}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},couponVo:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(t){t&&(this._lxViewClick("view","b_waimai_0vxjbhsu_mv",{page_type:1}),this.setData({showCoupon:!0}))}}},observers:{"activityInfo.couponVO":function(t){var e=this;t&&t.etime&&n.startCountDown(t.etime,(function(t){e.onChangeCount(t)}))}},data:{countDownUnit:"",countDownTxt:"",showCartoon:!1,showCoupon:!1,isShowCount:!0,show:!0,supriseText:[]},methods:{onChangeCount:function(t){var e=t.countDownTxt,i=t.isShowCount,o=t.countDownUnit;this.setData({countDownTxt:e,isShowCount:i,countDownUnit:o})},closeDialog:function(){this._lxViewClick("click","b_waimai_8dw67de0_mc",{page_type:1}),this.setData({showCoupon:!1})},topClose:function(){this._lxViewClick("click","b_waimai_x6kpyib2_mc",{page_type:1}),this.setData({showCoupon:!1})},goUse:function(){this.setData({showCoupon:!1}),this._lxViewClick("click","b_waimai_o5tjjli9_mc",{page_type:1});var t=this.data,e=t.activityInfo,i=e.teamId,o=e.couponVO,n=o.couponConfigId,s=o.urlKey,u=o.couponViewId,c=t.activityUuid,r=t.messageid,p=decodeURIComponent(JSON.stringify({couponConfigId:n,urlKey:s,couponViewId:u}));a({url:"/sub-activity/new-landing/index?teamId=".concat(i,"&activityUuid=").concat(c,"&messageid=").concat(r,"&from=1&coupon=").concat(p)})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(s,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/surprised-coupon/index.js'});require("sub-activity-inner/spell-lucky/components/surprised-coupon/index.js");$gwx5_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_47 || [];
function gz$gwx5_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'page-wraper'])
Z([[6],[[7],[3,'pageLoading']],[3,'show']])
Z([3,'banner'])
Z([[2,'?:'],[[7],[3,'navVisible']],[1,''],[1,'https://p0.meituan.net/travelcube/6ea63320e745d5b70f5e6d970c6a2c0b449.png']])
Z([3,'landing-nav'])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[7],[3,'navVisible']],[1,'background:#FFF'],[1,'background:transparent']]])
Z([3,'true'])
Z([3,'我的账户'])
Z([3,'middle'])
Z([3,'font-weight: 400;font-family: PingFangSC-Regular;font-size: 32rpx;'])
Z([[2,'==='],[[6],[[7],[3,'expireText']],[3,'length']],[1,3]])
Z([3,'exchange-main'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'activityInfo']],[3,'withDraw']],[[6],[[7],[3,'activityInfo']],[3,'withDrawlevel']]],[[6],[[6],[[7],[3,'activityInfo']],[3,'withDrawlevel']],[3,'length']]])
Z([3,'onClickCash'])
Z([[6],[[7],[3,'activityInfo']],[3,'withDraw']])
Z([3,'cash'])
Z([[2,'&&'],[[6],[[7],[3,'activityInfo']],[3,'exchange']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'exchange']],[3,'excCouponList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[6],[[7],[3,'activityInfo']],[3,'exchange']],[3,'excCouponList']])
Z(z[21])
Z([3,'onClickExg'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'couponId']])
Z([[6],[[7],[3,'item']],[3,'excValue']])
Z([[6],[[7],[3,'item']],[3,'urlKey']])
Z([3,'coupon'])
Z([3,'onClosePopup'])
Z([3,'cash-popup'])
Z([1,'height: auto;'])
Z([[7],[3,'showCashPopup']])
Z([[7],[3,'showRulePopup']])
Z([3,'onCloseRulePoup'])
Z([3,'onCloseText'])
Z([[7],[3,'defaultTabIndex']])
Z([[6],[[7],[3,'activityInfo']],[3,'ruleText']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_47=true;
var x=['./sub-activity-inner/spell-lucky/exchange/index.wxml','../../../components/page-loading/index.wxml','../../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_47_1()
var o8R=e_[x[0]].i
var x9R=e_[x[0]].j
_ai(o8R,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var fAS=_v()
_(r,fAS)
var cBS=_oz(z,1,e,s,gg)
var hCS=_gd(x[0],cBS,e_,d_)
if(hCS){
var oDS=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
fAS.wxXCkey=3
hCS(oDS,oDS,fAS,gg)
gg.f=cur_globalf
}
else _w(cBS,x[0],1,122)
var cES=_mz(z,'view',['bindtap',2,'bindtouchmove',1,'class',2],[],e,s,gg)
var oFS=_v()
_(cES,oFS)
if(_oz(z,5,e,s,gg)){oFS.wxVkey=1
}
else{oFS.wxVkey=2
var lGS=_n('view')
_rz(z,lGS,'class',6,e,s,gg)
var tIS=_mz(z,'nav-bar',['backIcon',7,'class',1,'navStyle',2,'showBack',3,'title',4,'titlePlace',5,'titleStyle',6],[],e,s,gg)
_(lGS,tIS)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,14,e,s,gg)){aHS.wxVkey=1
}
aHS.wxXCkey=1
_(oFS,lGS)
var eJS=_n('view')
_rz(z,eJS,'class',15,e,s,gg)
var bKS=_v()
_(eJS,bKS)
if(_oz(z,16,e,s,gg)){bKS.wxVkey=1
var xMS=_mz(z,'money-out',['bind:onClickCash',17,'couponVo',1,'type',2],[],e,s,gg)
_(bKS,xMS)
}
var oLS=_v()
_(eJS,oLS)
if(_oz(z,20,e,s,gg)){oLS.wxVkey=1
var oNS=_v()
_(oLS,oNS)
var fOS=function(hQS,cPS,oRS,gg){
var oTS=_mz(z,'money-out',['bind:onClickExg',25,'couponVo',1,'data-couponid',2,'data-excvalue',3,'data-urlkey',4,'type',5],[],hQS,cPS,gg)
_(oRS,oTS)
return oRS
}
oNS.wxXCkey=4
_2z(z,23,fOS,e,s,gg,oNS,'item','index','index')
}
bKS.wxXCkey=1
bKS.wxXCkey=3
oLS.wxXCkey=1
oLS.wxXCkey=3
_(oFS,eJS)
}
oFS.wxXCkey=1
oFS.wxXCkey=3
_(r,cES)
var lUS=_mz(z,'popup',['bind:onClose',31,'class',1,'popStyle',2,'show',3],[],e,s,gg)
_(r,lUS)
var o0R=_v()
_(r,o0R)
if(_oz(z,35,e,s,gg)){o0R.wxVkey=1
var aVS=_mz(z,'rule-popup',['bind:onClosePopup',36,'bind:onCloseText',1,'defaultTabIndex',2,'ruleText',3],[],e,s,gg)
_(o0R,aVS)
}
o0R.wxXCkey=1
o0R.wxXCkey=3
o8R.pop()
x9R.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/exchange/index.wxml'] = [$gwx5_XC_47, './sub-activity-inner/spell-lucky/exchange/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/exchange/index.wxml'] = $gwx5_XC_47( './sub-activity-inner/spell-lucky/exchange/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/exchange/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/exchange/index.js";define("sub-activity-inner/spell-lucky/exchange/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../adapter/index.js"),n=e(require("../../../utils/business/errorInfoReport.js")),r=e(require("../../../utils/throttle.js")),s=require("../../../api/analytics.js"),o=s.event,c=s.manual_pv,u=require("../../../pages/base.js"),l=require("../../../api/index.js"),p=l.submitWithDraw,v=l.submitWithCoupon,_=l.getMyLuckAccount,h=u({data:{pageLoading:{show:!0},navVisible:!1,activityInfo:{amount:0,withDraw:null,exchange:{tips:'优惠券可在美团外卖APP"我的-代金券"中查看和使用',excCouponList:[]}},expireText:[],showCashPopup:!1,selectCashIndex:-1,showRulePopup:!1,defaultTabIndex:0},observers:{"activityInfo.expireText":function(e){if(e){var t=e.split("#");this.setData({expireText:t})}}},onShow:function(){wx.hideShareMenu(),this.loading(!1),this.getBaseInfo(1),c({c_id:"c_waimai_edt1oyof"})},report:function(){o({event_type:"view",val_bid:"b_waimai_fr01qoww_mv"}),o({event_type:"view",val_bid:"b_waimai_rktybzdb_mv"}),this.data.activityInfo.withDraw&&o({event_type:"view",val_bid:"b_waimai_z2uuvatp_mv"})},getBaseInfo:function(e){var r=this;return a(t().mark((function a(){var s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,_();case 3:s=t.sent,n.default.raptorSetMetric("SGGetMyLuckAccountApiSuccess",1),(o=s.expireText)&&(o=o.split("#")),r.setData({activityInfo:s||{},expireText:o,pageLoading:{show:!1}},(function(){r.bindShowLog(),n.default.raptorSetMetric("SGGetMyLuckAccountRenderedSuccess",1)})),t.next=14;break;case 10:t.prev=10,t.t0=t.catch(0),5===t.t0.code?(0,i.Login)():(r.setData({pageLoading:{show:!1}}),r.toast({message:"请求异常，请稍后重试"}));case 14:return t.prev=14,e&&r.report(),t.finish(14);case 17:case"end":return t.stop()}}),a,null,[[0,10,14,17]])})))()},bindShowLog:function(){this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".exchange-main").relativeToViewport().observe(".excItem",(function(){o({event_type:"view",val_bid:"b_waimai_tp7506vq_mv"})}))}catch(e){console.error("监听模块曝光失败",e)}},onClickCash:function(){var e=this;o({event_type:"click",val_bid:"b_waimai_z2uuvatp_mc"}),o({event_type:"view",val_bid:"b_waimai_b7qswwrp_mv"}),n.default.raptorSetMetric("SGClickLuckyOnClickCashBtn",1),this.setData({showCashPopup:!0},(function(){e.data.showCashPopup&&n.default.raptorSetMetric("SGSpellLuckGoCashPopUpSuccess",1)}))},onClickExg:function(e){var i=this;return a(t().mark((function a(){var n,r,s,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.currentTarget.dataset,r=n.urlkey,s=n.excvalue,c=n.couponid,o({event_type:"click",val_bid:"b_waimai_tp7506vq_mc"}),t.prev=2,i.loading(!0),t.next=6,v({urlKey:r,excValue:s,couponId:c});case 6:i.toast({message:"兑换成功，已放入您的美团账户"}),i.onClosePopup(),i.getBaseInfo(),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(2),u=t.t0.msg,i.toast({message:u||"兑换失败"});case 15:return t.prev=15,i.loading(!1),t.finish(15);case 18:case"end":return t.stop()}}),a,null,[[2,11,15,18]])})))()},onPageScroll:(0,r.default)((function(e){var t=e.scrollTop;console.log(t),this.setData({navVisible:t>=10})}),10),onClickCashItem:function(e){var t=e.currentTarget.dataset.index;this.setData({selectCashIndex:t})},onSubmitCash:function(){var e=this;return a(t().mark((function a(){var i,n,r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o({event_type:"click",val_bid:"b_waimai_b7qswwrp_mc"}),i=e.data.activityInfo.withDrawlevel,n=void 0===i?{}:i,!(e.data.selectCashIndex<0)){t.next=5;break}return e.toast({message:"请选择提现金额"}),t.abrupt("return");case 5:return t.prev=5,t.next=8,p({withDraw:n[e.data.selectCashIndex]});case 8:r=t.sent,e.toast({message:r}),e.onClosePopup(),e.getBaseInfo(),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(5),s=t.t0.msg,e.toast({message:s});case 18:case"end":return t.stop()}}),a,null,[[5,14]])})))()},onClickShowRule:function(e){var t=e.currentTarget.dataset.index;console.log(t),0===t?(o({event_type:"click",val_bid:"b_waimai_fr01qoww_mc"}),o({event_type:"view",val_bid:"b_waimai_lrke3ajj_mv"})):(o({event_type:"click",val_bid:"b_waimai_rktybzdb_mc"}),o({event_type:"view",val_bid:"b_waimai_e0yo7iic_mv"})),this.setData({showRulePopup:!0,defaultTabIndex:t})},onCloseRulePoup:function(){o({event_type:"click",val_bid:"b_waimai_8vfs0g1t_mc"}),this.setData({showRulePopup:!1})},onCloseText:function(){o({event_type:"click",val_bid:"b_waimai_2lmy9ecd_mc"}),this.setData({showRulePopup:!1})},onClosePopup:function(){o({event_type:"click",val_bid:"b_waimai_ykiqfoo7_mc"}),this.setData({showCashPopup:!1})}});(0,i.InitPage)(h);
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/exchange/index.js'});require("sub-activity-inner/spell-lucky/exchange/index.js");$gwx5_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_48 || [];
function gz$gwx5_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-wraper fst-root'])
Z([[6],[[7],[3,'pageLoading']],[3,'show']])
Z([3,'packet-wraper'])
Z([3,'landing-nav'])
Z([3,'transition: all .2s ease-out;background:#FFF;'])
Z([3,'true'])
Z([3,'拼手气领现金红包'])
Z([3,'middle'])
Z([3,'font-weight: 400;font-family: PingFangSC-Regular;font-size: 32rpx;'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'activityInfoError']]],[[2,'!'],[[7],[3,'isActivityFinish']]]],[[2,'!'],[[7],[3,'userNoLogin']]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'pageStyleExp']],[1,'exp3']]])
Z([[7],[3,'activityInfo']])
Z([[7],[3,'activityUuid']])
Z([[7],[3,'baseInfo']])
Z([3,'hideJingXiMoudle'])
Z([3,'speedSet'])
Z([[7],[3,'g_source']])
Z([[7],[3,'isActivityFinish']])
Z([[7],[3,'isShowHotProductPannel']])
Z([[7],[3,'message_id']])
Z([[7],[3,'showJingXiMoudle']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isActivityFinish']]],[[2,'==='],[[7],[3,'state']],[1,'start']]],[[6],[[7],[3,'activityInfo']],[3,'owner']]])
Z([[7],[3,'supriseCouponTime']])
Z(z[15])
Z(z[16])
Z(z[17])
Z([3,'onTapButtonAction'])
Z([3,'pageReload'])
Z(z[23])
Z(z[24])
Z([[2,'||'],[[2,'||'],[[7],[3,'activityInfoError']],[[7],[3,'isActivityFinish']]],[[7],[3,'userNoLogin']]])
Z([[2,'||'],[[7],[3,'userNoLogin']],[[2,'&&'],[[7],[3,'testErrorInfo']],[[6],[[7],[3,'testErrorInfo']],[3,'show']]]])
Z([3,'empty-wrap test-wrap'])
Z([3,'error-warp'])
Z([[7],[3,'userNoLogin']])
Z([3,'onLogin'])
Z([3,'no-login'])
Z(z[40])
Z([1,true])
Z([3,'登录即可查看附近可参与活动'])
Z(z[42])
Z([3,'立即登录'])
Z([3,'goIndexPage'])
Z([3,'testing'])
Z([[6],[[7],[3,'testErrorInfo']],[3,'img']])
Z(z[42])
Z([[6],[[7],[3,'testErrorInfo']],[3,'messageList']])
Z([[6],[[7],[3,'testErrorInfo']],[3,'show']])
Z([3,'去超市首页逛逛'])
Z([[2,'!'],[[7],[3,'userNoLogin']]])
Z(z[15])
Z(z[42])
Z(z[16])
Z(z[17])
Z(z[23])
Z(z[15])
Z(z[42])
Z(z[16])
Z(z[17])
Z(z[23])
Z([3,'cash-empty'])
Z([3,'活动太火爆了，请稍后再试～'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isActivityFinish']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'origin']],[[2,'!'],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']]]]])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[6],[[7],[3,'activityInfo']],[3,'showJingXiPop']],[[2,'!'],[[6],[[7],[3,'luckyDynamicData']],[3,'showDynamic']]]])
Z(z[23])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newOldUser']],[1,1]],[[7],[3,'isShowSupriseCouponDialog']]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'newSup']]])
Z([3,'onClickCouponDialogClose'])
Z([3,'onClickCouponDialogUse'])
Z([[6],[[7],[3,'activityInfo']],[3,'couponVO']])
Z(z[26])
Z([[7],[3,'showFissionPop']])
Z(z[15])
Z([3,'closeFissionPop'])
Z(z[76])
Z([[7],[3,'fissionPopType']])
Z([[7],[3,'showDynamicFissionPop']])
Z([3,'closeFissionPopDynamic'])
Z([[6],[[7],[3,'activityInfo']],[3,'fissionPop']])
Z(z[81])
Z([[7],[3,'showGuideSharePop']])
Z(z[15])
Z([3,'closeGuideSharePop'])
Z(z[85])
Z([[2,'!'],[[7],[3,'isActivityFinish']]])
Z([[7],[3,'luckyDynamicData']])
Z(z[16])
Z([3,'onCloseCartoon'])
Z([3,'onLoadPageInfo'])
Z([[6],[[7],[3,'luckyDynamicData']],[3,'showDynamic']])
Z(z[23])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasShowSupriseCouponFloat']]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newOldUser']],[1,1]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'newSup']]],[[2,'!'],[[6],[[7],[3,'activityInfo']],[3,'clickNewuser']]]])
Z([3,'onClickCouponDialog'])
Z([[6],[[7],[3,'activityInfo']],[3,'newJingxiIcon']])
Z([3,'coupon'])
Z([[6],[[7],[3,'activityInfo']],[3,'resourceNiche']])
Z(z[97])
Z([[6],[[6],[[7],[3,'activityInfo']],[3,'resourceNiche']],[3,'icon']])
Z([3,'resource'])
Z([[7],[3,'showResourceNicheDialog']])
Z([3,'onCloseResourceNicheDialog'])
Z(z[100])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isShowFloat']],[[6],[[7],[3,'activityInfo']],[3,'fissionFloatIcon']]],[[6],[[7],[3,'activityInfo']],[3,'fissionButton']]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'fissionButtonStyle']],[1,'icon']]])
Z(z[97])
Z([[6],[[7],[3,'activityInfo']],[3,'fissionFloatIcon']])
Z([3,'share'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isShowExplosivesDialog']],[[6],[[7],[3,'activityInfo']],[3,'showBigSalePop']]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newOldUser']],[1,1]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'newUserStyle']],[1,'bigSale_pop']]],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']]],[[6],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']],[3,'bigSaleList']]],[[2,'>='],[[6],[[6],[[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']],[3,'bigSaleList']],[3,'length']],[1,2]]])
Z([[6],[[7],[3,'activityInfo']],[3,'bigSaleInfo']])
Z([3,'onCloseExplosivesDialog'])
Z([[6],[[7],[3,'activityInfo']],[3,'amount']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_48=true;
var x=['./sub-activity-inner/spell-lucky/index/index.wxml','../../../components/page-loading/index.wxml','../../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_48_1()
var eXS=e_[x[0]].i
var bYS=e_[x[0]].j
_ai(eXS,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var oZS=_v()
_(r,oZS)
var x1S=_oz(z,1,e,s,gg)
var o2S=_gd(x[0],x1S,e_,d_)
if(o2S){
var f3S=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oZS.wxXCkey=3
o2S(f3S,f3S,oZS,gg)
gg.f=cur_globalf
}
else _w(x1S,x[0],1,122)
var c4S=_mz(z,'view',['bindtap',2,'bindtouchmove',1,'capture-bind:touchstart',2,'class',3],[],e,s,gg)
var h5S=_v()
_(c4S,h5S)
if(_oz(z,6,e,s,gg)){h5S.wxVkey=1
}
else{h5S.wxVkey=2
var oFT=_n('view')
_rz(z,oFT,'class',7,e,s,gg)
var cHT=_mz(z,'nav-bar',['class',8,'navStyle',1,'showBack',2,'title',3,'titlePlace',4,'titleStyle',5],[],e,s,gg)
_(oFT,cHT)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,14,e,s,gg)){fGT.wxVkey=1
var hIT=_mz(z,'packet-header',['activityInfo',15,'activityUuid',1,'baseInfo',2,'bind:hideJingXiMoudle',3,'bind:speedSet',4,'gSource',5,'isActivityFinish',6,'isShowHotProductPannel',7,'messageid',8,'showJingXiMoudle',9,'showSetting',10,'supriseCouponTime',11],[],e,s,gg)
_(fGT,hIT)
var oJT=_mz(z,'packet-main',['activityInfo',27,'activityUuid',1,'baseInfo',2,'bind:onTapButtonAction',3,'bind:reload',4,'messageid',5,'showJingXiMoudle',6],[],e,s,gg)
_(fGT,oJT)
}
else if(_oz(z,34,e,s,gg)){fGT.wxVkey=2
var cKT=_v()
_(fGT,cKT)
if(_oz(z,35,e,s,gg)){cKT.wxVkey=1
var oLT=_n('view')
_rz(z,oLT,'class',36,e,s,gg)
var aNT=_n('view')
_rz(z,aNT,'class',37,e,s,gg)
var tOT=_v()
_(aNT,tOT)
if(_oz(z,38,e,s,gg)){tOT.wxVkey=1
var ePT=_mz(z,'error',['bind:tabErrorBase',39,'btnStyle',1,'img',2,'isInner',3,'message',4,'show',5,'textConfirm',6],[],e,s,gg)
_(tOT,ePT)
}
else{tOT.wxVkey=2
var bQT=_mz(z,'error',['bind:tabErrorBase',46,'btnStyle',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(tOT,bQT)
}
tOT.wxXCkey=1
tOT.wxXCkey=3
tOT.wxXCkey=3
_(oLT,aNT)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,53,e,s,gg)){lMT.wxVkey=1
var oRT=_mz(z,'packet-main',['activityInfo',54,'activityOnTest',1,'activityUuid',2,'baseInfo',3,'messageid',4],[],e,s,gg)
_(lMT,oRT)
var xST=_mz(z,'packet-header',['activityInfo',59,'activityOnTest',1,'activityUuid',2,'baseInfo',3,'messageid',4],[],e,s,gg)
_(lMT,xST)
}
lMT.wxXCkey=1
lMT.wxXCkey=3
_(cKT,oLT)
}
else{cKT.wxVkey=2
var oTT=_mz(z,'empty',['myClass',64,'tips',1],[],e,s,gg)
_(cKT,oTT)
}
cKT.wxXCkey=1
cKT.wxXCkey=3
cKT.wxXCkey=3
}
fGT.wxXCkey=1
fGT.wxXCkey=3
fGT.wxXCkey=3
_(h5S,oFT)
var o6S=_v()
_(h5S,o6S)
if(_oz(z,66,e,s,gg)){o6S.wxVkey=1
var fUT=_mz(z,'surprised-coupon',['activityInfo',67,'activityUuid',1,'isShow',2,'messageid',3],[],e,s,gg)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,71,e,s,gg)){cVT.wxVkey=1
var hWT=_mz(z,'suprise-coupon-dialog',['bind:onClickCouponDialogClose',72,'bind:onClickCouponDialogUse',1,'coupon',2,'supriseCouponTime',3],[],e,s,gg)
_(cVT,hWT)
}
cVT.wxXCkey=1
cVT.wxXCkey=3
_(o6S,fUT)
}
var c7S=_v()
_(h5S,c7S)
if(_oz(z,76,e,s,gg)){c7S.wxVkey=1
var oXT=_mz(z,'fission-pop',['activityInfo',77,'bind:closeFissionPop',1,'isShow',2,'type',3],[],e,s,gg)
_(c7S,oXT)
}
var o8S=_v()
_(h5S,o8S)
if(_oz(z,81,e,s,gg)){o8S.wxVkey=1
var cYT=_mz(z,'fission-pop-dynamic',['bind:closeFissionPopDynamic',82,'fissionPop',1,'isShow',2],[],e,s,gg)
_(o8S,cYT)
}
var l9S=_v()
_(h5S,l9S)
if(_oz(z,85,e,s,gg)){l9S.wxVkey=1
var oZT=_mz(z,'guide-share-pop',['activityInfo',86,'bind:closeGuideSharePop',1,'isShow',2],[],e,s,gg)
_(l9S,oZT)
}
var a0S=_v()
_(h5S,a0S)
if(_oz(z,89,e,s,gg)){a0S.wxVkey=1
var l1T=_mz(z,'coupon-animation',['activityInfo',90,'activityUuid',1,'bind:onCloseCartoon',2,'bind:onLoadPageInfo',3,'isShow',4,'messageid',5],[],e,s,gg)
_(a0S,l1T)
}
var tAT=_v()
_(h5S,tAT)
if(_oz(z,96,e,s,gg)){tAT.wxVkey=1
var a2T=_mz(z,'red-packet-float',['bind:onClickCouponDialog',97,'imgUrl',1,'type',2],[],e,s,gg)
_(tAT,a2T)
}
var eBT=_v()
_(h5S,eBT)
if(_oz(z,100,e,s,gg)){eBT.wxVkey=1
var t3T=_mz(z,'red-packet-float',['bind:onClickCouponDialog',101,'imgUrl',1,'type',2],[],e,s,gg)
_(eBT,t3T)
}
var bCT=_v()
_(h5S,bCT)
if(_oz(z,104,e,s,gg)){bCT.wxVkey=1
var e4T=_mz(z,'resource-niche-dialog',['bind:onCloseResourceNicheDialog',105,'resourceNiche',1],[],e,s,gg)
_(bCT,e4T)
}
var oDT=_v()
_(h5S,oDT)
if(_oz(z,107,e,s,gg)){oDT.wxVkey=1
var b5T=_mz(z,'red-packet-float',['bind:onClickCouponDialog',108,'imgUrl',1,'type',2],[],e,s,gg)
_(oDT,b5T)
}
var xET=_v()
_(h5S,xET)
if(_oz(z,111,e,s,gg)){xET.wxVkey=1
var o6T=_mz(z,'explosives-products-dialog',['bigSaleInfo',112,'bind:onCloseExplosivesDialog',1,'getMoney',2],[],e,s,gg)
_(xET,o6T)
}
o6S.wxXCkey=1
o6S.wxXCkey=3
c7S.wxXCkey=1
c7S.wxXCkey=3
o8S.wxXCkey=1
o8S.wxXCkey=3
l9S.wxXCkey=1
l9S.wxXCkey=3
a0S.wxXCkey=1
a0S.wxXCkey=3
tAT.wxXCkey=1
tAT.wxXCkey=3
eBT.wxXCkey=1
eBT.wxXCkey=3
bCT.wxXCkey=1
bCT.wxXCkey=3
oDT.wxXCkey=1
oDT.wxXCkey=3
xET.wxXCkey=1
xET.wxXCkey=3
}
h5S.wxXCkey=1
h5S.wxXCkey=3
_(r,c4S)
eXS.pop()
bYS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/index/index.wxml'] = [$gwx5_XC_48, './sub-activity-inner/spell-lucky/index/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/index/index.wxml'] = $gwx5_XC_48( './sub-activity-inner/spell-lucky/index/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/index/index.js";define("sub-activity-inner/spell-lucky/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../adapter/index.js"),o=require("../../../utils/param.js"),s=e(require("../../../utils/throttle.js")),n=e(require("../../../api/current-limiting-utils.js")),r=e(require("../../../utils/coupon-countdown.js")),c=e(require("../../../utils/business/errorInfoReport.js")),u=new r.default,d=require("../../../constants.js").URL_PREFIX,p=a.wxAPI.redirectTo,l=a.wxAPI.navigateTo,g=a.wxAPI.switchTab,h=require("./log.js"),f=a.eventBus,y=require("../../../utils/mix.js"),m=require("../../../api/index.js"),v=m.getLuckyBaseInfo,I=m.getLuckyCoupon,w=m.showLuckyDynamicPop,S=m.luckyFissionStart,x=m.recordNewSupClick,k=require("../../../pages/base.js")({data:{pageLoading:{show:!0},navVisible:!1,baseInfo:{stime:0,etime:0,shareImg:"https://p1.meituan.net/travelcube/53cb86ff2e9ea4932ecd320267058b21737382.png@750w_80q",shareText:"购物返红包",ruleText:"活动规则",activityUuid:""},activityInfoError:!1,activityInfo:{showJingXiPop:!1,pageStyleExp:"",showDynamicExp:"auto",showDynamic:!1,teamLogStatus:1,teamId:"teamidteamidteamidteamid",status:2,expireTime:16207,owner:!0,leaderId:33333,leaderNickName:"sdasd",leaderImg:"https://p0.meituan.net/travelcube/e2ca6956b88352d1574091361e57fc831000.png",couponCount:5,totalAmount:1,pageMainText:"头像+昵称+发出x个红包+“拼”icon",amount:1,couponStatusText:"xxxxxx",joinStatus:1,surprisedText:"惊喜模块文案",couponVO:null,newOldUser:1,request_code:2,riskResultCode:1,members:[{userName:"好友昵称",headImg:"http://p0.meituan.net/codeman/fe94a4f46827fe4b2549f165604333559995.png",amount:1,couponIcon:"http://....",optinum:!0,owner:!1}],fissionPop:{buttonName:"",desc:"",exp:"",gainLimit:0,giftDesc:0,icon:"",title:"",shareInfo:{content:"",icon:"",title:"",url:""}},guideSharePop:{buttonName:"",desc:"",icon:"",title:"",popIcon:null},ongoingTeam:{orderId:"",activityUuid:"",teamId:"",gainLimit:""},customerStartLimit:!1,customerStartDesc:"",shareButton:"origin_button",newJingxiIcon:"http://p0.meituan.net/scarlett/a20844d403856949a7d34a344f3d60cf272641.png",newUserStyle:null,resourceNiche:null},luckyDynamicData:{showDynamic:!1,leaderNickName:"",leaderImg:""},showGuideSharePop:!1,showDynamicFissionPop:!1,showFissionPop:!1,state:"fail",isActivityFinish:!1,userNoLogin:!1,fissionPopType:"",message_id:"",hasShowSupriseCouponFloat:!1,isShowSupriseCouponDialog:!1,isShowExplosivesDialog:!0,isShowHotProductPannel:!1,supriseCouponTime:"",showResourceNicheDialog:!1,isShowFloat:!0,testErrorInfo:null},isOnLoad:0,riskQuery:null,route_options:{},onLoad:function(e){var a=this;return i(t().mark((function i(){var o,s,n,r,u,d,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.activityUuid,s=e.orderId,n=e.teamId,r=e.source,u=void 0===r?0:r,d=e.message_id,p=e.g_source,a.pageMetricsHandler=a.startMetricsPoint("page_load_speed"),c.default.raptorSetMetric("SGSpellLuckyOnLoad",1,{activityUuid:o,isOnLoad:a.isOnLoad}),a.route_options=e,t.next=6,a.verifyActivity();case 6:a.loading(!1),a.activityUuid=o,a.orderId=s,a.teamId=n,a.source=u,a.g_source=p,a.message_id=d,a.setData({message_id:d,activityUuid:o}),a.pageReload();case 15:case"end":return t.stop()}}),i)})))()},onShow:function(){701===this.riskResultCode&&this.pageRedirect()},pageRedirect:function(){p({url:"/sub-activity-inner/spell-lucky/index/index?".concat((0,o.setQueryString)(this.route_options||{}))})},onUnload:function(){f.off("user:login",this.pageRedirect)},onClickCouponDialog:function(e){switch((e||{}).detail){case"coupon":this.setData({isShowSupriseCouponDialog:!0,hasShowSupriseCouponFloat:!0}),this.recordSupriseCouponFloat();break;case"resource":this.setData({showResourceNicheDialog:!0});break;case"share":this.startNewActivity("share"),this.setData({isShowFloat:!1})}},onCloseResourceNicheDialog:function(){this.setData({showResourceNicheDialog:!1})},recordSupriseCouponFloat:function(){return i(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,x();case 3:e.next=8;break;case 5:e.prev=5,e.t0=e.catch(0),console.log("惊喜劵浮窗点击-记录失败",e.t0);case 8:case"end":return e.stop()}}),e,null,[[0,5]])})))()},onPageScroll:(0,s.default)((function(e){var t=e.scrollTop;this.setData({navVisible:t>=10})}),10),verifyActivity:function(){var e=this;return i(t().mark((function i(){var o,s,n,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.Yoda)("verify-activity");case 2:(o=t.sent)&&(s=o.responseCode,n=o.requestCode,r=o.riskResultCode,e.riskQuery={responseCode:s,requestCode:n,riskResultCode:r});case 4:case"end":return t.stop()}}),i)})))()},onCloseExplosivesDialog:function(){this.setData({isShowExplosivesDialog:!1,isShowHotProductPannel:!0})},onClickCouponDialogUse:function(){var e=this,t=this.data,i=t.activityInfo,a=i.teamId,o=i.couponVO,s=o.couponConfigId,n=o.urlKey,r=o.couponViewId,c=t.activityUuid,u=t.message_id,d=decodeURIComponent(JSON.stringify({couponConfigId:s,urlKey:n,couponViewId:r}));l({url:"/sub-activity/new-landing/index?teamId=".concat(a,"&activityUuid=").concat(c,"&messageid=").concat(u,"&from=1&coupon=").concat(d),success:function(){setTimeout(e.onClickCouponDialogClose,1e3)}})},onClickCouponDialogClose:function(){this.setData({isShowSupriseCouponDialog:!1,showJingXiMoudle:!0})},onCloseCartoon:function(){this.setData({"luckyDynamicData.showDynamic":!1})},onTapPage:function(e){a.Jsguard.move(e)},pageReload:function(){this._lxPv(),this.isInfoLoading=!1,this.luckyDynamicPop()},onLoadPageInfo:function(){var e=this;return i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isInfoLoading){t.next=2;break}return t.abrupt("return");case 2:return e.isInfoLoading=!0,t.next=5,e.getBaseInfo();case 5:return t.next=7,e.getActivityInfo();case 7:e.isInit=!1;case 8:case"end":return t.stop()}}),i)})))()},loginError:function(){this.setData({pageLoading:{show:!1},userNoLogin:!0})},onLogin:function(){f.off("user:login",this.pageRedirect),f.on("user:login",this.pageRedirect),(0,a.Login)()},luckyDynamicPop:function(){var e=this;return i(t().mark((function i(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:1}),t.next=4,w({teamId:e.teamId});case 4:a=t.sent,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:2}),a.showDynamic?e.metricsFMP({pageLoading:{show:!1},userNoLogin:!1,luckyDynamicData:a},{key:"fst_pop"}):(e.pageInfoMetricsHandler=e.startMetricsPoint("page_load_speed_act_init"),e.onLoadPageInfo()),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),5===t.t0.code?e.loginError():(console.log("助力弹窗接口失败",t.t0),e.setData({pageLoading:{show:!1}}),e.error({ok:function(){e.setData({pageLoading:{show:!0}}),e.pageReload()},img:"no-net",textOK:"重新加载",message:(0,n.default)(Number(t.t0.code),"您的手机网络好像不太流畅哦~")}));case 12:case"end":return t.stop()}}),i,null,[[0,9]])})))()},onShareAppMessage:function(e){c.default.raptorSetMetric("SGSLShareMessage",1);var t={};e&&e.target&&e.target.dataset&&(t=this.getDatasetBySelector?this.getDatasetBySelector(e.target.dataset.selector,e.target.dataset):e.target.dataset);var i={};if("fission-pop"===t.type){var a=this.data.activityInfo.fissionPop.shareInfo;i={title:a.title,imageUrl:a.icon,path:a.url}}else{var o=this.data.baseInfo;i={title:o.shareText,imageUrl:o.shareImg,path:"".concat(d,"/sub-activity/spell-lucky/index/index?activityUuid=").concat(this.activityUuid,"&teamId=").concat(this.teamId,"&orderId=").concat(this.orderId,"&g_source=sg_412")}}return i},getBaseInfo:function(){var e=this;return i(t().mark((function i(){var a,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a={activityUuid:e.activityUuid,orderId:e.orderId},t.next=4,v(a);case 4:o=t.sent,e.setData({baseInfo:o||{},userNoLogin:!1}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(0),5===t.t0.code?e.loginError():e.toast({message:"请求异常，请稍后重试"});case 12:case"end":return t.stop()}}),i,null,[[0,8]])})))()},joinRisk:function(e){var t=e.request_code,i=e.riskResultCode,o={};t&&(o="string"==typeof t?JSON.parse(t):t),701===i&&(this.riskResultCode=i,o.riskResultCode=i,(0,a.Yoda)("risk",o)),704===i&&(o.redirect=!0,o.requestCode=o.request_code,o.riskResultCode=i,(0,a.Yoda)("antiSpider",o))},startSupriseTimeCount:function(e){var t=this;u.startCountDown(e,(function(e){t.setData({supriseCouponTime:e})}))},getActivityInfo:function(){var e=this;return i(t().mark((function i(){var o,s,n,r,u,d,p,l,g,h,f,y,m,v,w,S,x,k,D,L,M,P,C;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=e.riskQuery||{},s=o.responseCode,n=o.requestCode,r=o.riskResultCode,e.riskQuery=null,e.pageInfoMetricsHandler&&e.pageInfoMetricsHandler.pointId&&e.pageInfoMetricsHandler.add({step:1}).end(),e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:3}),t.next=7,a.Jsguard.getFinger();case 7:return u=t.sent,d={fingerprint:u,teamId:e.teamId,request_code:n,response_code:s,riskResultCode:r,activityUuid:e.activityUuid,orderId:e.orderId},e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:4}),t.next=12,I(d);case 12:p=t.sent,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:5}),c.default.raptorSetMetric("SGSpellLuckyGetActivityInfoApiSuccess",1,{activityUuid:e.activityUuid,isOnLoad:e.isOnLoad}),e.joinRisk(p),l=p.showJingXiPop,g=p.fissionPop,h=p.couponVO,f=p.newUserStyle,y=p.bigSaleInfo,m=y&&y.bigSaleList&&y.bigSaleList.length<2,e.metricsFMP({pageLoading:{show:!1},activityInfo:p||{},g_source:e.g_source,showFissionPop:!l&&!!g,showJingXiMoudle:h&&h.etime>=0&&(null===f||"origin"===f||"newSup"===f&&p.clickNewuser),activityInfoError:!1,isActivityFinish:!1,userNoLogin:!1,isShowHotProductPannel:"bigSale_direct"===f||"bigSale_pop"===f&&(m||!y.showBigSalePop)},{key:"fst_info"},(function(){e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:6}).end(),p&&c.default.raptorSetMetric("SGSepllLuckyGetActivityInfoRenderedSuccess",1,{activityUuid:e.activityUuid,isOnLoad:e.isOnLoad}),e.isOnLoad=1})),h&&h.etime>=0&&e.startSupriseTimeCount(h.etime),t.next=27;break;case 22:t.prev=22,t.t0=t.catch(0),v=t.t0.code,w=t.t0.msg,S=t.t0.data,v&&11!==v&&11008!==v&&c.default.raptorSetMetric("SGSpellLuckyGetActivityInfoApiFail",1,{activityUuid:e.activityUuid,isOnLoad:e.isOnLoad,code:v,msg:w}),5===v?(e.loginError(),e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:"err_end"}).end()):11===v||11008===v?(e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:5}),c.default.raptorSetMetric("SGSpellLuckyGetActivityInfoApiSuccess",1,{activityUuid:e.activityUuid,isOnLoad:e.isOnLoad}),x=S.showJingXiPop,k=S.fissionPop,D=S.couponVO,L=S.status,M=S.bigSaleInfo,P=M&&M.bigSaleList&&M.bigSaleList.length<2,0===L&&e.toast({message:w}),e.setData({pageLoading:{show:!1},activityInfo:S||{},g_source:e.g_source,showFissionPop:!x&&!!k,showJingXiMoudle:D&&D.etime>=0&&(null===S.newUserStyle||"origin"===S.newUserStyle||"newSup"===S.newUserStyle&&S.clickNewuser),activityInfoError:!1,isActivityFinish:!1,userNoLogin:!1,isShowHotProductPannel:"bigSale_direct"===S.newUserStyle||"bigSale_pop"===S.newUserStyle&&(P||!M.showBigSalePop)},(function(){e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:6}).end(),c.default.raptorSetMetric("SGSepllLuckyGetActivityInfoRenderedSuccess",1,{activityUuid:e.activityUuid,isOnLoad:e.isOnLoad}),e.isOnLoad=1})),D&&D.etime>=0&&e.startSupriseTimeCount(D.etime)):(e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:"err_end"}).end(),C=null,11009===v&&(C={show:!0,messageList:w.split("\n"),img:"testing"}),e.setData({testErrorInfo:C,isActivityFinish:!0,pageLoading:{show:!1},activityInfo:{teamId:e.teamId},g_source:e.g_source,activityInfoError:!0}));case 27:case"end":return t.stop()}}),i,null,[[0,22]])})))()},startNewActivity:function(e){var o=this;return i(t().mark((function i(){var s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.Jsguard.getFinger();case 3:return s=t.sent,t.next=6,S({fingerprint:s});case 6:n=t.sent,o.setData({"activityInfo.fissionPop":n,showDynamicFissionPop:!0,"activityInfo.ongoingTeam":!0,fissionPopType:e}),t.next=14;break;case 10:t.prev=10,t.t0=t.catch(0),2===t.t0.code||9===t.t0.code?o.toast({message:t.t0.msg}):o.toast({message:"网络异常，请稍后再试~"}),console.log("发起裂变活动失败",t.t0);case 14:case"end":return t.stop()}}),i,null,[[0,10]])})))()},closeGuideSharePop:function(){this.setData({showGuideSharePop:!1})},closeFissionPopDynamic:function(){this.setData({showDynamicFissionPop:!1})},closeFissionPop:function(){this.setData({showFissionPop:!1})},hideJingXiMoudle:function(){this.setData({showJingXiMoudle:!1}),this.pageReload()},onTapButtonAction:function(e){var t=e.detail.target.dataset.type,i=this.data.activityInfo,a=i.customerStartLimit,o=i.customerStartDesc,s=i.ongoingTeam,n=i.status,r=i.fissionPop;if("withdraw"===t&&(0===n?this.setData({showGuideSharePop:!0}):l({url:"/sub-activity/spell-lucky/exchange/index"})),"goActivity"===t){var c=s.teamId,u=s.orderId,d=s.activityUuid;l(c&&u&&d?{url:"/sub-activity/spell-lucky/index/index?activityUuid=".concat(d,"&teamId=").concat(c,"&orderId=").concat(u)}:{url:r&&r.shareInfo&&r.shareInfo.url})}"startActivity"===t&&(a?this.toast({message:o}):this.startNewActivity())},goIndexPage:function(){g({url:"/pages/index/index"})}});(0,a.InitPage)(y(k,h));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/index/index.js'});require("sub-activity-inner/spell-lucky/index/index.js");